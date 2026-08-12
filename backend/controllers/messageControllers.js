import { Message } from "../models/messageModel.js";
import {Conversation} from "../models/conversationModel.js";

export const sendMessage=async(req,res)=>{
try{
const senderId=req.id;
const receiverId=req.params.id;
const {message}=req.body;
let gotConversation= await Conversation.findOne({
    participants:{$all:[senderId,receiverId]},//all:array mai id jo store hogi usse find krega participants
});
if(!gotConversation){
    gotConversation=await Conversation.create({
        participants:[senderId,receiverId]
    })
};


const newMessage=await Message.create({
    senderId,receiverId,message
});
if(newMessage){
    gotConversation.messages.push(newMessage._id);
};
await gotConversation.save();
//socket io
return res.status(201).json({
    message:"Message sent successfully"
})

}
catch (error) {
    console.error(error);
    return res.status(500).json({
        message: error.message
    });
}}

export const getMessage=async(req,res)=>{
    try{
const receiverId=req.params.id;
const senderId =req.id;
const conversation=await Conversation.findOne({
    participants:{$all:[senderId,receiverId]}//all:array mai id jo store hogi usse find krega participants
}).populate("messages");
return res.status(200).json(conversation?.messages);
    }
    catch(error){
        console.log(error);

}}