import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Subscription Name is required'],
        trim: true,
        minlength: [3, 'Subscription Name must be at least 3 characters long'],
        maxlength: [100, 'Subscription Name must be at most 100 characters long']
    },
    price: {
        type: Number,
        required: [true, 'Subscription Price is required'],
        min: [0, 'Subscription Price must be at least 0'],
        max: [1000, 'Subscription Price must be at most 1,000'],
    },
    currency: {
         type: String,
         required: [true, 'Currency is required'],
        enum: ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'NZD', 'CHF', 'JPY', 'CNY', 'RMB'],
        default: 'USD'
    },
    frequency: {
        type: String,
        enum: ['Monthly', 'Yearly', 'Daily', 'Weekly'],
        default: 'Monthly'
    },
    category: {
        type: String,
        enum: ['sports', 'entertainment', 'health', 'fitness', 'technology', 'gaming', 'music', 'books', 'food', 'travel'],
        required: true
    },
    paymentMethod: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'cancelled'],
        default: 'active'
    },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (value) => value <= new Date(),
            message: 'Start Date must be in the past',
        }
    },
    renewalDate: {
        type: Date,
        validate: {
            validator: (value) => value >= this.startDate,
            message: 'End Date must be after Start Date'
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    }
}, { timestamps: true });

subscriptionSchema.pre('save', function(next) {
    if(!this.renewalDate) {
        const renewalPeriods = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365
        };
        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);

        // Auto-update status if renewal date is past
        if(this.renewalDate < new Date()) {
            this.status = 'inactive';
        }

        next();
    }
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;
