from rest_framework.decorators import api_view , permission_classes
from rest_framework.response import Response
from .models import Product , Category , Order, OrderItem
from .serializer import ProductSerializer ,CategorySerializer,OrderSerializer, OrderItemSerializer
from django.shortcuts import render
from rest_framework import status
from django.core.paginator import Paginator
from django.http import HttpResponse
from django.contrib.auth.models import User
from django.contrib.auth import authenticate 
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken

@api_view(["GET"])
def product_list(request):
    product = Product.objects.all()
    paginator = Paginator(product , 50 ) 
    page = request.GET.get("page")
    page_obj = paginator.get_page(page)
    serializer = ProductSerializer( page_obj, many = True)
    return Response(serializer.data)

@api_view(["GET"])
def product_detail(request, id):
    try:
        product = Product.objects.get(id = id)
        serializer = ProductSerializer(product)
        return Response(serializer.data)
    except Product.DoesNotExist:
        return Response(
        {"error" : "Product not found"},
        status = status.HTTP_404_NOT_FOUND
        )

@api_view(["POST"])
def add_product(request):
    serializer = ProductSerializer(data = request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status = status.HTTP_201_CREATED)
    return Response(serializer.errors, status = status.HTTP_400_BAD_REQUEST)

@api_view(["PUT"])
def update_product(request, id):
    try:
        product = Product.objects.get(id = id)
    except Product.DoesNotExist:
        return Response( 
            {"error" : "Product Not Found"},
            status = status.HTTP_404_NOT_FOUND
        )
    serializer = ProductSerializer(product,data = request.data)

    if serializer.is_valid():
        serializer.save()
        return Response( serializer.data )
    return Response(
            serializer.errors,
            status = status.HTTP_400_BAD_REQUEST
            )

@api_view(["DELETE"])
def delete_product(request, id):
    try:
        product = Product.objects.get( id = id)
        product.delete()
        return Response(
            status = status.HTTP_204_NO_CONTENT
        )
    except Product.DoesNotExist:
        return Response(
            {"error" : "Products not found"},
            status = status.HTTP_404_NOT_FOUND
        )

@api_view(["GET"])
def list_product(request):
    search = request.GET.get("search")
    if search:
        products = Product.objects.filter(name__icontains = search)
    else:
        products = Product.objects.all()
    serializer = ProductSerializer(products, many = True)
    print(serializer.data)
    return Response(serializer.data)

@api_view(["GET"])
def category_list(request):
    categories = Category.objects.all()
    serializer = CategorySerializer(categories, many=True)
    return Response(serializer.data)

@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def create_order(request):

    if request.method == "GET":

        orders = Order.objects.filter(
            user=request.user
        ).order_by("-created_at")

        serializer = OrderSerializer(
            orders,
            many=True
        )

        return Response(serializer.data)


    if request.method == "POST":

        data = request.data

        customer_name = data.get("customer_name", "").strip()
        phone = data.get("phone", "").strip()
        address = data.get("address", "").strip()
        city = data.get("city", "").strip()
        pincode = data.get("pincode", "").strip()

        if not customer_name:
            return Response(
                {"error": "Customer name is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not phone:
            return Response(
                {"error": "Phone number is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not phone.isdigit() or len(phone) != 10:
            return Response(
                {"error": "Phone number must contain exactly 10 digits."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not address:
            return Response(
                {"error": "Address is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not city:
            return Response(
                {"error": "City is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not pincode.isdigit() or len(pincode) != 6:
            return Response(
                {"error": "Pincode must contain exactly 6 digits."},
                status=status.HTTP_400_BAD_REQUEST
            )

        items = data.get("items")

        if not items:
            return Response(
                {"error": "Order must contain at least one item."},
                status=status.HTTP_400_BAD_REQUEST
            )

        for item in items:

            product_id = item.get("product")
            quantity = item.get("quantity")

            if not product_id:
                return Response(
                    {"error": "Product ID is required."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if not quantity or int(quantity) <= 0:
                return Response(
                    {"error": "Quantity must be greater than 0."},
                    status=status.HTTP_400_BAD_REQUEST
                )

            try:

                product = Product.objects.get(
                    id=product_id
                )

            except Product.DoesNotExist:

                return Response(
                    {
                        "error": f"Product with ID {product_id} not found."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

            if product.stock != "Available":

                return Response(
                    {
                        "error": f"{product.name} is out of stock."
                    },
                    status=status.HTTP_400_BAD_REQUEST
                )

        order = Order.objects.create(

            customer_name=customer_name,
            phone=phone,
            address=address,
            city=city,
            pincode=pincode,
            total_amount=data.get("total_amount", 0),
            user=request.user,

        )

        for item in items:

            product = Product.objects.get(
                id=item["product"]
            )

            OrderItem.objects.create(

                order=order,
                product=product,
                quantity=item["quantity"],
                price=item["price"]

            )
        serializer = OrderSerializer(order)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )
    
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def order_detail(request, id):

    try:
        order = Order.objects.get(id=id , user = request.user)

    except Order.DoesNotExist:
        return Response(
            {"error": "Order not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = OrderSerializer(order)

    return Response(serializer.data) 

@api_view(["POST"])
def register_user(request):
    username = request.data.get("username")
    email = request.data.get("email")
    password = request.data.get("password")
    if not username or not email or not password:
        return Response(
            { "error" : "all fields required"},
            status = status.HTTP_404_BAD_REQUEST
        )

    if User.objects.filter(username = username).exists():
        return Response(
            {"error" : "username already exists"},
            status = status.HTTP_404_NOT_FOUND
        )

    if User.objects.filter(email = email).exists():
        return Response(
            {"error" : "email already exists"},
            status=status.HTTP_404_NOT_FOUND
        )
    user = User.objects.create_user(
        username = username,
        email = email,
        password = password
    )
    return Response(
        {"message": " user registered successfully"},
        status = status.HTTP_201_CREATED
    )

@api_view(["POST"])
def login_user(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response(
            {"error": "username and password invalid"},
            status = status.HTTP_400_BAD_REQUEST
        )

    user = authenticate(
        username = username,
        password = password
    )

    if user is None:
        return Response(
            {"error" : "Invalid username or no username"},
            status = status.HTTP_401_UNAUTHORIZED
        )

    refresh = RefreshToken.for_user(user)
    
    return Response(
        {
            "message" : "Login successful",
            "username" : user.username,
            "email" : user.email,
            "access": str(refresh.access_token),
            "refresh": str(refresh),
        },
        status = status.HTTP_200_OK
    )

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def cancel_order(request, id):

    try:
        order = Order.objects.get(
            id=id,
            user=request.user
        )

    except Order.DoesNotExist:
        return Response(
            {"error": "Order not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    if order.status not in ["pending", "confirmed"]:
        return Response(
            {"error": "This order cannot be cancelled"},
            status=status.HTTP_400_BAD_REQUEST
        )

    order.status = "cancelled"
    order.save()

    serializer = OrderSerializer(order)

    return Response(
        serializer.data,
        status=status.HTTP_200_OK
    )

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def current_user(request):
    return Response({
        "username": request.user.username,
        "email": request.user.email
    })

def products(request):
    return HttpResponse("Products")