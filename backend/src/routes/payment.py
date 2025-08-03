import stripe
import os
from flask import Blueprint, request, jsonify

payment_bp = Blueprint('payment', __name__)

# Set your secret key: remember to change this to your live secret key in production
# The key should be in an environment variable, not hard-coded
stripe.api_key = os.environ.get('STRIPE_SECRET_KEY')

@payment_bp.route('/payment/create-intent', methods=['POST'])
def create_payment_intent():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['amount', 'property_id', 'check_in', 'check_out']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
                
        # Create a PaymentIntent with the order amount and currency
        intent = stripe.PaymentIntent.create(
            amount=data['amount'],  # amount in cents
            currency='usd',
            receipt_email=data.get('customer_email'),
            metadata={
                'property_id': data['property_id'],
                'check_in': data['check_in'],
                'check_out': data['check_out'],
                'customer_name': data.get('customer_name', '')
            }
        )
        return jsonify({"clientSecret": intent.client_secret})
    except stripe.error.StripeError as e:
        # Handle Stripe-specific errors
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        # Handle other exceptions
        return jsonify({'error': str(e)}), 500

# Webhook endpoint to handle Stripe events
@payment_bp.route('/payment/webhook', methods=['POST'])
def webhook_received():
    webhook_secret = os.environ.get('STRIPE_WEBHOOK_SECRET')
    payload = request.data
    sig_header = request.headers.get('Stripe-Signature')
    
    if webhook_secret and payload and sig_header:
        # Verify webhook signature and extract the event
        try:
            event = stripe.Webhook.construct_event(
                payload=payload,
                sig_header=sig_header,
                secret=webhook_secret
            )
            data = event['data']
            event_type = event['type']
        except Exception as e:
            return jsonify({'error': str(e)}), 400
            
        # Handle the event
        if event_type == 'payment_intent.succeeded':
            payment_intent = data['object']
            # Handle successful payment - update booking status, send confirmation email, etc.
            print(f"Payment for {payment_intent['metadata']['property_id']} succeeded.")
        elif event_type == 'payment_intent.payment_failed':
            payment_intent = data['object']
            # Handle failed payment - notify user, update booking status, etc.
            print(f"Payment for {payment_intent['metadata']['property_id']} failed.")
            
        return jsonify({"status": "success"})
    else:
        return jsonify({'error': "Webhook configuration error"}), 500
