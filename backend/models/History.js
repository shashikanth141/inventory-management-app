const mongoose = require('mongoose');

const HistorySchema = new mongoose.Schema({
    product_id :{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Product',
        required:true
    },
    old_quantity : {
        type : Number,
        required : true
    },
    change_date :{
        type : Date, 
        default : Date.now 
    },
    user_info : {
        type : String,
        default: 'System Update'
    },
}, {timestamps : true})

module.exports = mongoose.model('History', HistorySchema)