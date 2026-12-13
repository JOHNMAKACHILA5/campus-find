
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Item, Claim, UserProfile


class ItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = '__all__'
        read_only_fields = ['user', 'created_at']


class ClaimSerializer(serializers.ModelSerializer):
    class Meta:
        model = Claim
        fields = '__all__'
        read_only_fields = ['user', 'submitted_at']


class RegisterSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(write_only=True)
    admission_number = serializers.CharField(write_only=True)
    phone = serializers.CharField(write_only=True)
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = [
            'username',
            'email',
            'password',
            'full_name',
            'admission_number',
            'phone'
        ]

    def create(self, validated_data):
        full_name = validated_data.pop('full_name')
        admission_number = validated_data.pop('admission_number')
        phone = validated_data.pop('phone')
        password = validated_data.pop('password')

        user = User.objects.create_user(
            username=admission_number,
            password=password,
            email=validated_data['email']
        )

        UserProfile.objects.create(
            user=user,
            full_name=full_name,
            admission_number=admission_number,
            phone=phone
        )

        return user
