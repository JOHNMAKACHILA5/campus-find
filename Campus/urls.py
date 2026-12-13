
from django.urls import path

from .views import (
    ItemListCreateView,
    ItemDetailView,
    ClaimListCreateView,
    RegisterView,
    LoginView,
    LogoutView
)

urlpatterns = [
    path('items/', ItemListCreateView.as_view(), name='item-list-create'),
    path('items/<int:pk>/', ItemDetailView.as_view(), name='item-detail'),
    path('claims/', ClaimListCreateView.as_view(), name='claim-list-create'),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
]
