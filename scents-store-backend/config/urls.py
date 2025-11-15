from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from products.views import ProductViewSet, CategoryViewSet
from orders.views import OrderViewSet
from users.views import UserViewSet, CustomTokenObtainPairView
from django.http import JsonResponse

def api_root(request):
    return JsonResponse({
        'message': 'Welcome to Scents Store API',
        'endpoints': {
            'admin': '/admin/',
            'products': '/api/products/',
            'categories': '/api/categories/',
            'orders': '/api/orders/',
            'users': '/api/users/',
            'auth_login': '/api/token/',
            'auth_refresh': '/api/token/refresh/',
        }
    })

router = DefaultRouter()
router.register(r'products', ProductViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'orders', OrderViewSet, basename='order')
router.register(r'users', UserViewSet, basename='user')

urlpatterns = [
    path('', api_root),
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/token/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
