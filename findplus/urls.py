
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import TemplateView
from django.views.static import serve


urlpatterns = [
    # Django Admin
    path('admin/', admin.site.urls),

    # Django API
    path('api/', include('Campus.urls')),

    # React CSS and JavaScript files
    re_path(
        r'^assets/(?P<path>.*)$',
        serve,
        {
            'document_root': settings.BASE_DIR / 'frontend' / 'dist' / 'assets'
        }
    ),

    # React homepage
    path('', TemplateView.as_view(template_name='index.html'), name='home'),
]

# Uploaded images
if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )

# React Router pages
urlpatterns += [
    re_path(
        r'^(?!admin/|api/|media/|assets/).*$',
        TemplateView.as_view(template_name='index.html'),
    ),
]
