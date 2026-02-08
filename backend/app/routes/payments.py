from fastapi import APIRouter

router = APIRouter()


@router.post("/payments/mpesa/initiate")
async def initiate_mpesa_payment():
    """Initiate M-Pesa payment"""
    return {"message": "Initiate M-Pesa payment - to be implemented"}


@router.post("/payments/card/initiate")
async def initiate_card_payment():
    """Initiate card payment"""
    return {"message": "Initiate card payment - to be implemented"}


@router.get("/payments/{order_id}/status")
async def check_payment_status(order_id: str):
    """Check payment status"""
    return {"status": "pending", "order_id": order_id}
