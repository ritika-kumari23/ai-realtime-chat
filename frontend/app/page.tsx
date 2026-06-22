"use client";

import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import io from "socket.io-client";
import { useEffect, useState } from "react";
import axios from "axios";

const socket = io("http://localhost:5000");

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
const [suggestion, setSuggestion] = useState("");
  useEffect(() => {
    socket.on("receive-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receive-message");
    };
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("send-message", message);
    setMessage("");
  };
const getSuggestion = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/ai/suggest",
      {
        message,
      }
    );

    setSuggestion(response.data.reply);
  } catch (error) {
    console.log(error);
  }
};
const handlePayment = async () => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/ai/create-order"
    );

    const order = response.data;

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "AI Chat Premium",
      description: "Premium Access",
      order_id: order.id,

      handler: function (response: any) {
        alert("Payment Successful!");

        console.log(response);
      },
    };

    const rzp = new (window as any).Razorpay(options);

    rzp.open();
  } catch (error) {
    console.log(error);
  }
};
  if (!user) {
    return (
      <div className="p-10">
        <GoogleLogin
          onSuccess={(response) => {
            const userData: any = jwtDecode(
              response.credential!
            );

            setUser(userData);
          }}
        />
      </div>
    );
  }

  return (
    <div className="p-10">
      <h2>Welcome {user.name}</h2>

      <div
        style={{
          border: "1px solid #ccc",
          height: "300px",
          overflowY: "auto",
          padding: "10px",
          marginTop: "20px",
        }}
      >
        {messages.map((msg, index) => (
          <p key={index}>{msg}</p>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />

<p
  onClick={() => setMessage(suggestion)}
  style={{
    cursor: "pointer",
    color: "blue",
  }}
>
  AI Suggestion: {suggestion}
</p>
<button onClick={getSuggestion}>
  Suggest Reply
</button>

<button onClick={sendMessage}>
  Send
</button>

<button onClick={handlePayment}>
  Upgrade to Premium ₹100
</button>
    </div>
  );
}