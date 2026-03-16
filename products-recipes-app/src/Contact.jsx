import React from "react";
function Contact() {
    return (
        <div id="maincontact">
            <h1 style={{ margin: "0px", fontSize: "2.5em", fontWeight: "600", fontFamily: "Arial, sans-serif", color: "darkcyan" }}>Contact us</h1>
            <p style={{fontFamily:"-apple-system",fontSize:"1em",fontWeight:"300",color:"darkcyan"}}>Have a question or idea? Contact us anytime and we’ll get back to you as soon as possible.</p>
            <div id="addressanduser">
                <div id="address">
                    <table >
                        <tbody>
                            <tr className="tr">
                                <td className="contacttd"><strong>Address:</strong></td>
                                <td className="contacttd"><p>Silk city of Andhra Pradesh</p></td>
                            </tr>
                            <tr className="tr">
                                <td className="contacttd"><strong>Mobile:</strong></td>
                                <td className="contacttd"><p>+91 96XXXXXX46</p></td>
                            </tr>
                            <tr className="tr">
                                <td className="contacttd"><strong>E-mail</strong></td>
                                <td className="contacttd">
                                    <p>ap@gmail.com</p>
                                </td>
                            </tr>
                            <tr className="tr">
                                <td className="contacttd"><strong>Working hours:</strong></td>
                                <td className="contacttd"><p>9:00 AM to 6:00 PM</p></td>
                            </tr>
                        </tbody>
                    </table>

                </div>
                <div id="user">
                    <table>
                        <tbody>
                            <tr>
                                <td className="usertd"><strong>Name</strong></td>
                                <td className="usertd"><input type="text" placeholder="Enter your name" /></td>
                            </tr>
                            <tr>
                                <td className="usertd"><strong>E-mail</strong></td>
                                <td className="usertd"><input type="email" placeholder="Enter your email" /></td>
                            </tr>
                            <tr>
                                <td className="usertd" id="texttd"><strong>Textarea</strong></td>
                                <td className="usertd"><textarea placeholder="Enter your message" id="textarea" /></td>
                            </tr>
                        </tbody>
                    </table>
                    <button id="btn">Send Details</button>
                </div>
            </div>
        </div>
    )
}
export default Contact