/**
 * Template padrão do componente de CEP.
 */
export const defaultTemplate = {
    /**
     * Estilos encapsulados no Shadow DOM.
     */
    style: `
        <style>
            :host {
                display: block;
                margin-bottom: 16px;
                max-width: 350px;
                font-family: system-ui, sans-serif;
                background: #fafafa;
                border: 1px solid #ddd;
                border-radius: 6px;
                padding: 16px;
            }

            .form-label {
                font-weight: 600;
                display: block;
                margin-bottom: 4px;
            }

            .form-input {
                width: 100%;
                padding: 6px 8px;
                border: 1px solid #ccc;
                border-radius: 4px;
                box-sizing: border-box;
            }

            .form-input:focus {
                outline: none;
                border-color: #3b82f6;
            }

            .form-input[readonly] {
                background: #f3f3f3;
            }

            .loading {
                margin-top: 12px;
                font-size: 0.9em;
                color: #555;
                display: none;
            }

            .loading.is-visible {
                display: block;
            }

            .result .form-field,
            .result p {
                margin-top: 12px;
            }

            .result p {
                margin-bottom: 0;
            }

            .error {
                color: #d32f2f;
                font-weight: 600;
            }
        </style>
    `,

    /**
     * Renderiza o campo de CEP e as áreas de estado.
     */
    markup: (uid) => `
            <div class="form-field">
                <label for="cep-${uid}" class="form-label">CEP</label>
                <input
                    type="search"
                    class="form-input"
                    id="cep-${uid}"
                    maxlength="9"
                    placeholder="Digite o CEP"
                />
            </div>

            <div class="loading">Buscando...</div>
            <div class="result"></div>
    `,

    /**
     * Renderiza os campos do endereço a partir dos dados do CEP.
     */
    renderAddress: (data, uid) => {
        const { logradouro, bairro, localidade, uf } = data;

        return `
            <div class="form-field">
                <label for="logradouro-${uid}" class="form-label">Logradouro</label>
                <input
                    type="text"
                    class="form-input"
                    id="logradouro-${uid}"
                    value="${logradouro || ""}"
                />
            </div>

            <div class="form-field">
                <label for="numero-${uid}" class="form-label">Número</label>
                <input
                    type="text"
                    class="form-input"
                    id="numero-${uid}"
                    placeholder="Digite o número"
                />
            </div>

            <div class="form-field">
                <label for="bairro-${uid}" class="form-label">Bairro</label>
                <input
                    type="text"
                    class="form-input"
                    id="bairro-${uid}"
                    value="${bairro || ""}"
                    readonly
                />
            </div>

            <div class="form-field">
                <label for="localidade-${uid}" class="form-label">Cidade</label>
                <input
                    type="text"
                    class="form-input"
                    id="localidade-${uid}"
                    value="${localidade || ""}"
                    readonly
                />
            </div>

            <div class="form-field">
                <label for="uf-${uid}" class="form-label">Estado</label>
                <input
                    type="text"
                    class="form-input"
                    id="uf-${uid}"
                    value="${uf || ""}"
                    readonly
                />
            </div>

            <div class="form-field">
                <label for="complemento-${uid}" class="form-label">Complemento</label>
                <input
                    type="text"
                    class="form-input"
                    id="complemento-${uid}"
                    placeholder="Digite o complemento"
                />
            </div>
        `;
    },

    /**
     * Renderiza a mensagem de erro.
     */
    renderError: (msg) => `<p class="error">${msg}</p>`,
};
