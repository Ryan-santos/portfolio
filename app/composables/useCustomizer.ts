import { defaultConfig, themeOptions } from "~/utils/customizer";
import { applyTheme, type CustomizerConfig } from "~/utils/theme";

/**
 * Dono da configuração visual. `config` é o que o visitante escolheu; `motion` já junta o
 * botão "Animações" com o `prefers-reduced-motion`.
 *
 * O servidor não conhece a escolha: nada que aparece no HTML inicial pode depender de
 * `config` ou `motion` no template. Use os atributos `data-*` do `<html>` pelo CSS.
 */
export const useCustomizer = () => {
    const config = useState<CustomizerConfig>("customizer", () => ({ ...defaultConfig }));
    const motion = useState("customizer-motion", () => true);

    const apply = (input: unknown) => {
        const result = applyTheme(input, themeOptions, window);
        config.value = result.config;
        motion.value = result.motion;
    };

    const load = () => {
        let saved: unknown;
        try {
            saved = JSON.parse(localStorage.getItem(themeOptions.storageKey) ?? "null");
        } catch {
            // Armazenamento bloqueado ou texto quebrado: fica o padrão.
        }
        apply(saved);
    };

    /** Recalcula o tema quando muda uma preferência do sistema, sem gravar nada. */
    const refresh = () => apply(config.value);

    const update = (changes: Partial<CustomizerConfig>) => {
        apply({ ...config.value, ...changes });
        try {
            localStorage.setItem(themeOptions.storageKey, JSON.stringify(config.value));
        } catch {
            // Sem armazenamento, a escolha vale até sair da página.
        }
    };

    return { config: readonly(config), motion: readonly(motion), load, refresh, update };
};