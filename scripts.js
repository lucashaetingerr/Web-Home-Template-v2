document.addEventListener('DOMContentLoaded', () => {
    const traducoes = {
        pt: {
            title: "@lucashaetingerr - Home Template",
            paragraph: "Revele os padrões ocultos nas curvas de luz estelar e preveja a probabilidade de cada conjunto de dados revelar um novo mundo.",
            feature1: "Missão Contínua",
            feature2: "Telemetria em Tempo Real",
            feature3: "Colaboração Global",
            navHome: "Início",
            navInsights: "Insights de Exoplanetas",
            navDetection: "Formulário de Detecção",
            joinMission: "Junte-se à Missão"
        },
        en: {
            title: "@lucashaetingerr - Home Template",
            paragraph: "Surface the hidden patterns inside stellar light curves and forecast how likely each dataset reveals a new world.",
            feature1: "Continuous Mission",
            feature2: "Real-Time Telemetry",
            feature3: "Global Collaboration",
            navHome: "Home",
            navInsights: "Exoplanet Insights",
            navDetection: "Detection Form",
            joinMission: "Join The Mission"
        }
    };

    function definirLingua(lang) {
        document.querySelectorAll('[data-lang-key]').forEach(elem => {
            const chave = elem.getAttribute('data-lang-key');
            if (traducoes[lang] && traducoes[lang][chave]) {
                elem.textContent = traducoes[lang][chave];
            }
        });
        document.title = traducoes[lang].title;
        document.documentElement.lang = lang;
    }

    function atualizarSeletores(lang) {
        document.querySelectorAll('.language-selector span').forEach(span => {
            span.classList.toggle('active', span.getAttribute('data-lang') === lang);
        });
    }

    document.querySelectorAll('.language-selector span').forEach(span => {
        span.addEventListener('click', event => {
            const linguaEscolhida = event.currentTarget.getAttribute('data-lang');
            definirLingua(linguaEscolhida);
            atualizarSeletores(linguaEscolhida);
        });
    });

    const botaoHamburger = document.getElementById('hamburger');
    const navMobile = document.getElementById('mobile-nav');
    const iconeHamburger = botaoHamburger.querySelector('i');

    botaoHamburger.addEventListener('click', () => {
        navMobile.classList.toggle('active');
        iconeHamburger.classList.toggle('fa-bars');
        iconeHamburger.classList.toggle('fa-times');
    });

    document.querySelectorAll('a, .logo, .feature-tag').forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.hasAttribute('data-lang')) return;
            e.preventDefault();
            console.log(`Elemento clicado: ${item.innerText || 'Logo'}`);
        });
    });

    definirLingua('pt');
});
