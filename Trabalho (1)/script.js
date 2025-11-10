// Função para abrir página de detalhes do carro
function openCarDetail(pageUrl) {
    console.log('Tentando abrir:', pageUrl); // Para debug
    window.open(pageUrl, '_self');
}

// Função para abrir modal de contato
function openContactModal(carModel, carPrice) {
    const modal = document.getElementById('contactModal');
    const carInput = document.getElementById('car');
    
    carInput.value = `${carModel} - ${carPrice}`;
    modal.style.display = 'block';
}

// Função para fechar modal
function closeModal() {
    const modal = document.getElementById('contactModal');
    modal.style.display = 'none';
}

// Função para enviar formulário
function submitForm(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        car: document.getElementById('car').value,
        message: document.getElementById('message').value
    };
    
    // Simular envio do formulário
    console.log('Dados do formulário:', formData);
    
    // Mostrar mensagem de sucesso
    alert('Obrigado pelo seu interesse! Entraremos em contato em breve.');
    
    // Resetar formulário e fechar modal
    document.getElementById('contactForm').reset();
    closeModal();
}

// Fechar modal ao clicar fora
window.addEventListener('click', function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Filtros
const filterSelects = document.querySelectorAll('.filter-group select');
filterSelects.forEach(select => {
    select.addEventListener('change', function() {
        console.log('Filtro alterado:', this.value);
        // Aqui você pode implementar a filtragem real dos carros
    });
});

// Debug: Verificar se a função está sendo chamada
console.log('Script carregado - função openCarDetail disponível');