// Script para atualizar o valor do Range de Preço (usado nas páginas de categoria)
document.addEventListener('DOMContentLoaded', () => {
    const priceRange = document.getElementById('price-range');
    const rangeLabel = document.querySelector('label[for="price-range"]');

    if (priceRange && rangeLabel) {
        function updateRangeLabel() {
            // Formatação simples para R$ X,XX
            const value = parseFloat(priceRange.value);
            const formattedPrice = value.toFixed(2).replace('.', ',');
            rangeLabel.textContent = `Até R$ ${formattedPrice}`;
        }

        // Inicializa com o valor padrão
        updateRangeLabel();

        // Atualiza ao arrastar
        priceRange.addEventListener('input', updateRangeLabel);
    }
});

// Funções para a Página de Detalhes do Produto (produto-exemplo.html)

/**
 * Troca a imagem principal na galeria do produto.
 * @param {string} newSrc - Nova URL da imagem.
 * @param {HTMLElement} element - O elemento miniatura clicado.
 * @param {string} newAlt - Novo texto alternativo para a imagem.
 */
function changeImage(newSrc, element, newAlt) {
    const displayImage = document.getElementById('display-image');
    if (!displayImage) return;

    displayImage.src = newSrc;
    displayImage.alt = newAlt;

    // Remove a classe 'active' de todas as miniaturas
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });

    // Adiciona a classe 'active' à miniatura clicada
    element.classList.add('active');
}

/**
 * Seleciona uma opção de tamanho/cor e desmarca as outras no mesmo grupo.
 * @param {HTMLElement} selectedButton - O botão de opção clicado.
 */
function selectOption(selectedButton) {
    const parent = selectedButton.closest('.option-buttons');
    if (!parent) return;

    // Desmarca todas as outras opções no mesmo grupo
    parent.querySelectorAll('button').forEach(button => {
        button.classList.remove('active');
        button.setAttribute('aria-checked', 'false');
    });

    // Marca a opção selecionada
    selectedButton.classList.add('active');
    selectedButton.setAttribute('aria-checked', 'true');

    // Em um app real, você faria algo com o valor selecionado aqui.
    const dataType = selectedButton.getAttribute('data-size') ? 'Tamanho' : 'Opção';
    const dataValue = selectedButton.getAttribute('data-size') || selectedButton.textContent.trim();
    console.log(`${dataType} selecionado:`, dataValue);
}