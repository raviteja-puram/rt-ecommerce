from django.db import models
from django.contrib.auth.models import User

class Category(models.Model):
    name = models.CharField(max_length = 100, unique = True)
    created_at = models.DateTimeField(auto_now_add = True)
    updated_at = models.DateTimeField(auto_now = True)

    def __str__(self):
        return self.name
    
class Product(models.Model):
    name = models.CharField(max_length = 150)
    price = models.DecimalField( max_digits=10, decimal_places = 2 )
    brand = models.CharField(max_length = 100)
    stock = models.CharField(max_length = 20)
    description = models.TextField()
    image = models.ImageField( upload_to = "Images/" )
    category = models.ForeignKey(Category , on_delete =models.CASCADE)
    created_at = models.DateTimeField(auto_now_add = True)
    updated_at = models.DateTimeField(auto_now = True)

    def __str__(self):
        return self.name

class Order(models.Model):

    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("confirmed", "Confirmed"),
        ("shipped", "Shipped"),
        ("delivered", "Delivered"),
        ("cancelled", "Cancelled"),
    ]
    
    customer_name = models.CharField(max_length = 150)
    phone = models.CharField(max_length = 20)
    address = models.TextField()
    city = models.CharField(max_length = 40)
    pincode = models.CharField(max_length = 10)
    total_amount = models.DecimalField(max_digits = 10, decimal_places = 2 )
    status = models.CharField(max_length = 10, choices = STATUS_CHOICES, default = "pending")
    created_at = models.DateTimeField(auto_now_add = True)
    user = models.ForeignKey(
            User,
            on_delete=models.CASCADE,
            related_name="orders",
            null = True,
            blank = True
        )

    def __str__(self):
        return f"Order #{self.id} - {self.customer_name}"

class OrderItem(models.Model):
    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name="items"
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE
    )

    quantity = models.PositiveIntegerField()
    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    def __str__(self):
        return f"{self.product.name} x {self.quantity}"

    