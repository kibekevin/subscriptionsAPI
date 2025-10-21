import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Subscription name is required'],
        minLength: 3,
        maxLength: 100
    },
    price: {
        type: Number,
        required: [true, 'Subscription price is required'],
        min: [0, 'Price cannot be negative or zero']
    },
    currency: {
        type: String,
        enum: ['USD', 'EUR', 'GBP', 'JPY', 'USDT'],
        default: 'USD'
    },
    frequency: {
        type: String,
        enum: ['daily','weekly','monthly', 'yearly']
    },
    category: {
        type: String,
        enum: ['entertainment', 'education', 'productivity', 'health', 'other'],
        default: 'other',
        required: [true, 'Subscription category is required'] 
    },
    paymentMethod: {
        type: String,
        enum: ['credit_card', 'debit_card', 'paypal', 'bank_transfer', 'crypto'],
        default: 'credit_card',
        required: [true, 'Payment method is required'],
        trim: true
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'canceled', 'paused'],
        default: 'active'
    },
    startDate: {
        type: Date,
        required: [true, 'Start date is required'],
        validate: {
            validator: function(value) {
                return value <= new Date();
            },
            message: 'Start date cannot be in the future'
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: function(value) {
                return value > this.startDate,
                message, 'Renewal date must be after start date'
            }
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User reference is required']
    }
}, { timestamps: true});



//Pre-save hook to auto-calculate renewal date and set status
subscriptionSchema.pre('save', function(next) {
    //Auto-calculate renewal date if missing
    if (!this.renewalDate) {
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        }

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
    }

    
    //Auto-set status to inactive if renewal date has passed
    if (this.renewalDate < new Date()) {
        this.status = 'inactive';
    }


    next();
})



const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;