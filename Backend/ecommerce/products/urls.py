from django.contrib import admin
from django.urls import path
from . import views 
from django.conf.urls.static import static
from django.conf import settings


urlpatterns = [
    path("", views.products, name = "products"),
    path("api/products/", views.product_list, name = "product_list"),
    path("api/products/<int:id>/", views.product_detail,  name = "product_detail"),
    path("api/add_product/", views.add_product, name = "add_product"),
    path("api/update_product/<int:id>/", views.update_product, name = "update_product"),
    path("api/delete_product/<int:id>/", views.delete_product, name = "delete_product"),
    path("api/list_product/", views.list_product, name = "list_product"),
    path("api/categories/",views.category_list, name = "category_list"),
    path("api/orders/", views.create_order ),
    path("api/orders/<int:id>/", views.order_detail),
    path("api/orders/<int:id>/cancel/",views.cancel_order , name = "cancel_order"),
    path("api/register/" , views.register_user),
    path("api/login/", views.login_user),
    path("api/user/", views.current_user, name="current_user"),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)