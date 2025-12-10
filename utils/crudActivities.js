import User from '../data/userModel.js';
import express from 'express';

export default class UserController {
    //create user
    async newUser(req, res) {
        const {name, age, phone} = req.body;
        try{ 
        if(phone === await User.findOne({phone})) {
            return res.json({message: "user already exists"})
        }
        const user = await User.create({name, age, phone});
            return res.status(201).json({message: "new user created", user})
        }
        catch(err){
            return res.status(500).json({message: "server error"})
        }
    }

     //get all users
    async getUsers(req, res) {
        try{ 
            const allUsers = await User.find();
            if(!allUsers){
                return res.status(400).json({message: "no user found"})
            }
            return res.status(200).json({message: "found users", allUsers});
        }
        catch(err){
            return res.status(500).json({message: "server error"})
        }
    }

    //get users by id
    async getUserById(req, res) {
        const id = req.params.id;
        try {
            const userById = await User.findById(id);
            if(!userById) {
                return res.status(400).json({message: "no user with such id"});
            }
            return res.status(200).json({message: "user found", userById});
        }
        catch(err){
            return res.status(500).json({message: "server error"})
        }
    }


    //update user
    async updateUser(req, res) {
        const id = req.params.id;
        const {name, age, phone} = req.body;
        try {
            const existingUser = await User.findById(id);
            if(!existingUser) {
                return res.status(400).json({message: "no user with this id"});

            }
            const updatedUser = await User.findByIdAndUpdate(id, {name, age, phone});
            return res.status(200).json({message: "user detail updated successfully"});
        }
        catch(err){
            return res.status(500).json({message: "server error"});
        }
    }

    //delete user
    async deleteUser(req, res) {
        const id = req.params.id;
        try {
            const existingUser = await User.findById(id);
            if(!existingUser) {
                return res.status(400).json({message: "no user with this id"});

            }
            const deletedUser = await User.findByIdAndDelete(id)
            return res.status(200).json({message: "user deleted successfully"});
        }
         catch(err){
            return res.status(500).json({message: "server error"});
        }
    }


}