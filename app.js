// Configuración
const API_URL_KEY = 'api_url';
let API_BASE_URL = localStorage.getItem(API_URL_KEY) || '';

// Cargar URL guardada al iniciar
window.addEventListener('DOMContentLoaded', () => {
    const savedUrl = localStorage.getItem(API_URL_KEY);
    if (savedUrl) {
        document.getElementById('apiUrl').value = savedUrl;
        API_BASE_URL = savedUrl;
        checkApiStatus();
        loadProducts();
    }
});

// Guardar URL de API
function saveApiUrl() {
    const url = document.getElementById('apiUrl').value.trim();
    if (!url) {
        showAlert('Por favor ingresa una URL válida', 'warning');
        return;
    }
    
    // Remover slash final si existe
    API_BASE_URL = url.endsWith('/') ? url.slice(0, -1) : url;
    localStorage.setItem(API_URL_KEY, API_BASE_URL);
    
    showAlert('URL de API guardada correctamente', 'success');
    checkApiStatus();
    loadProducts();
}

// Verificar estado de la API
async function checkApiStatus() {
    if (!API_BASE_URL) {
        updateStatusBadge('danger', 'No configurado');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        const data = await response.json();
        
        if (data.status === 'healthy') {
            updateStatusBadge('success', 'Conectado');
        } else {
            updateStatusBadge('warning', 'Advertencia');
        }
    } catch (error) {
        updateStatusBadge('danger', 'Error de conexión');
        console.error('Error checking API status:', error);
    }
}

// Actualizar badge de estado
function updateStatusBadge(type, text) {
    const badge = document.getElementById('apiStatus');
    const statusText = document.getElementById('statusText');
    const colorMap = {
        'success': 'text-success',
        'warning': 'text-warning',
        'danger': 'text-danger',
        'secondary': 'text-secondary'
    };
    
    badge.querySelector('i').className = `bi bi-circle-fill ${colorMap[type]}`;
    statusText.textContent = text;
}

// Cargar productos
async function loadProducts() {
    if (!API_BASE_URL) {
        showAlert('Por favor configura la URL de la API primero', 'warning');
        return;
    }

    const container = document.getElementById('productsContainer');
    const emptyState = document.getElementById('emptyState');
    const loadingBtn = document.querySelector('.loading');
    
    loadingBtn.classList.add('active');

    try {
        const response = await fetch(`${API_BASE_URL}/api/products`);
        
        if (!response.ok) {
            throw new Error('Error al cargar productos');
        }
        
        const products = await response.json();
        
        if (products.length === 0) {
            container.innerHTML = '';
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            renderProducts(products);
        }
    } catch (error) {
        showAlert('Error al cargar los productos: ' + error.message, 'danger');
        console.error('Error loading products:', error);
    } finally {
        loadingBtn.classList.remove('active');
    }
}

// Renderizar productos
function renderProducts(products) {
    const container = document.getElementById('productsContainer');
    
    container.innerHTML = products.map(product => `
        <div class="col-md-6 col-lg-4">
            <div class="card product-card h-100">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="card-title mb-0">${escapeHtml(product.name)}</h5>
                        <span class="badge ${product.stock > 0 ? 'bg-success' : 'bg-danger'} badge-custom">
                            ${product.stock > 0 ? 'En stock' : 'Agotado'}
                        </span>
                    </div>
                    <p class="card-text text-muted small">${escapeHtml(product.description || 'Sin descripción')}</p>
                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <div>
                            <h4 class="text-primary mb-0">$${parseFloat(product.price).toFixed(2)}</h4>
                            <small class="text-muted">Stock: ${product.stock}</small>
                        </div>
                        <div class="btn-group">
                            <button class="btn btn-sm btn-outline-primary btn-action" onclick="editProduct(${product.id})" title="Editar">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger btn-action" onclick="deleteProduct(${product.id})" title="Eliminar">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Crear o actualizar producto
document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (!API_BASE_URL) {
        showAlert('Por favor configura la URL de la API primero', 'warning');
        return;
    }

    const productId = document.getElementById('productId').value;
    const productData = {
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value)
    };

    try {
        let response;
        if (productId) {
            // Actualizar producto existente
            response = await fetch(`${API_BASE_URL}/api/products/${productId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData)
            });
        } else {
            // Crear nuevo producto
            response = await fetch(`${API_BASE_URL}/api/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(productData)
            });
        }

        if (!response.ok) {
            throw new Error('Error al guardar el producto');
        }

        showAlert(
            productId ? 'Producto actualizado correctamente' : 'Producto creado correctamente', 
            'success'
        );
        resetForm();
        loadProducts();
    } catch (error) {
        showAlert('Error: ' + error.message, 'danger');
        console.error('Error saving product:', error);
    }
});

// Editar producto
async function editProduct(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
        
        if (!response.ok) {
            throw new Error('Error al cargar el producto');
        }
        
        const product = await response.json();
        
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productDescription').value = product.description || '';
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        
        document.getElementById('formTitle').textContent = 'Editar Producto';
        document.getElementById('submitBtnText').textContent = 'Actualizar Producto';
        document.getElementById('cancelBtn').style.display = 'inline-block';
        
        // Scroll al formulario
        document.getElementById('productForm').scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        showAlert('Error al cargar el producto: ' + error.message, 'danger');
        console.error('Error editing product:', error);
    }
}

// Eliminar producto
async function deleteProduct(id) {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Error al eliminar el producto');
        }

        showAlert('Producto eliminado correctamente', 'success');
        loadProducts();
    } catch (error) {
        showAlert('Error: ' + error.message, 'danger');
        console.error('Error deleting product:', error);
    }
}

// Resetear formulario
function resetForm() {
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    document.getElementById('formTitle').textContent = 'Nuevo Producto';
    document.getElementById('submitBtnText').textContent = 'Crear Producto';
    document.getElementById('cancelBtn').style.display = 'none';
}

// Mostrar alertas
function showAlert(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Escapar HTML para prevenir XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
