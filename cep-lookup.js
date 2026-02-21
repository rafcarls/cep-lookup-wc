import { defaultTemplate } from "./templates/default.js";

/**
 * Web Component para consulta de CEP usando a API ViaCEP.
 */
class CepLookup extends HTMLElement {
    /** Template visual (HTML + CSS). */
    static get template() {
        return defaultTemplate;
    }

    /** UID da instância para vincular ids internos do template. */
    #uid = crypto.randomUUID();

    constructor() {
        super();

        // Shadow DOM aberto (acessível via element.shadowRoot para debug/testes)
        this.attachShadow({ mode: "open" });

        const { style, markup } = CepLookup.template;

        this.shadowRoot.innerHTML = `
            ${style}
            ${markup(this.#uid)}
        `;
    }

    /** Inicializa referências e registra eventos. */
    connectedCallback() {
        this.loading = this.shadowRoot.querySelector(".loading");
        this.result = this.shadowRoot.querySelector(".result");
        this.inputCep = this.shadowRoot.querySelector(`#cep-${this.#uid}`);

        this.inputCep.addEventListener("input", this.#handleInput);

        if (this.hasAttribute("value")) this.#setCep(this.getAttribute("value"));
    }

    /** Retorna os dados atuais do endereço. */
    get value() {
        const inputs = this.result.querySelectorAll(".form-input");

        return {
            cep: this.#keepOnlyNumbers(this.inputCep?.value || ""),
            logradouro: inputs[0]?.value || "",
            numero: inputs[1]?.value || "",
            bairro: inputs[2]?.value || "",
            localidade: inputs[3]?.value || "",
            uf: inputs[4]?.value || "",
            complemento: inputs[5]?.value || "",
        };
    }

    /** Define o CEP no input e dispara a busca quando válido. */
    #setCep(value) {
        if (!this.inputCep) return;

        this.inputCep.value = this.#applyMask(value);

        const cep = this.#keepOnlyNumbers(value);

        if (cep.length === 8) this.#lookupCep();
    }

    /** Dispara o evento de sucesso com os dados do endereço. */
    #emitSuccess(data) {
        this.dispatchEvent(
            new CustomEvent("cep-lookup:success", {
                detail: {
                    cep: data.cep,
                    logradouro: data.logradouro,
                    bairro: data.bairro,
                    localidade: data.localidade,
                    uf: data.uf,
                },
                bubbles: true,
                composed: true,
            }),
        );
    }

    /** Dispara o evento de erro na consulta. */
    #emitError(message) {
        this.dispatchEvent(
            new CustomEvent("cep-lookup:error", {
                detail: { message },
                bubbles: true,
                composed: true,
            }),
        );
    }

    /** Consulta o CEP, renderiza o endereço e emite eventos. */
    async #lookupCep() {
        const cep = this.#keepOnlyNumbers(this.inputCep.value);

        if (!this.#isValidCep(cep)) {
            this.#renderError("CEP inválido!");
            return;
        }

        this.#clearResult();
        this.#toggleLoading(true);

        try {
            const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

            if (!response.ok) throw new Error("Erro HTTP");

            const data = await response.json();

            if (data.erro) {
                this.#renderError("CEP não encontrado!");
                return;
            }

            this.result.innerHTML = CepLookup.template.renderAddress(data, this.#uid);

            this.#emitSuccess(data);
        } catch {
            this.#emitError("CEP inválido!");
            this.#renderError("Erro ao buscar CEP!");
        } finally {
            this.#toggleLoading(false);
        }
    }

    /** Aplica a máscara de CEP no formato 00000-000. */
    #applyMask = (value) =>
        value
            .replace(/\D/g, "")
            .replace(/(\d{5})(\d)/, "$1-$2")
            .replace(/(-\d{3})\d+?$/, "$1");

    /** Limpa a área de resultado. */
    #clearResult = () => (this.result.innerHTML = "");

    /** Trata a digitação aplicando máscara e controlando a busca. */
    #handleInput = () => {
        this.inputCep.value = this.#applyMask(this.inputCep.value);

        const cep = this.#keepOnlyNumbers(this.inputCep.value);

        if (cep.length < 8) {
            this.#clearResult();
            return;
        }

        if (cep.length === 8) this.#lookupCep();
    };

    /** Verifica se o CEP possui 8 dígitos. */
    #isValidCep = (cep) => cep.length === 8;

    /** Remove caracteres não numéricos. */
    #keepOnlyNumbers = (value) => value.replace(/\D/g, "");

    /** Renderiza uma mensagem de erro. */
    #renderError = (msg) => (this.result.innerHTML = CepLookup.template.renderError(msg));

    /** Alterna a exibição do indicador de carregamento. */
    #toggleLoading = (show) => this.loading.classList.toggle("is-visible", show);
}

customElements.define("cep-lookup", CepLookup);
