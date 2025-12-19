import React from "react";
import "../App.css";
import Etudiantmenue from '../component/etudiantmenu'
export default class Contact extends React.Component{
    render() {
        return(
        <div className="main_space">
            <Etudiantmenue/>
            <form className="contact">
                <legend><h1>Send to Teacher</h1></legend>
                <form class="login-form" action="#" method="post">
                    <div class="form-group">
                        <label for="name">Your full Name</label>
                        <input class="search-input" type="name" id="mail" name="username" placeholder="Full Name"/>
                    </div>
                    <div class="form-group">
                        <label for="email">Your Email</label>
                        <input class="search-input" type="name" id="mail" name="mail" placeholder="Your Email"/>
                    </div>
                    <div class="form-group">
                        <label for="email">Teacher Email</label>
                        <input class="search-input" type="name" id="mail" name="mail" placeholder="Teacher Email"/>
                    </div>
                    <div class="form-group">
                        <label for="message">Object:</label>
                        <input class="search-input" type="text-area" name="message" placeholder="Object"/>
                    </div>
                    <div class="form-group">
                        <label for="message">Message:</label>
                        <textarea class="search-input" type="text-area" name="message"placeholder="Your Message" rows="20" cols="68"/>
                    </div>
                    <div class="form-group">
                        <label for="file-upload" class="custom-file-upload">Project File Upload</label>
                        <input id="file-upload" type="file" />
                    </div><br/>
                    <button className="button" type="submit"><strong>Send</strong></button>
                </form>
            </form>
        </div>

        );

    }
}