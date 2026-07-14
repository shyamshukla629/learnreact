function Contact(){

return(

<div className="min-h-screen bg-gray-100 dark:bg-gray-950 py-16">
<div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow">


<h1 className="text-4xl font-bold mb-6">
Contact Us
</h1>


<input
className="border p-3 w-full mb-4"
placeholder="Name"
/>


<input
className="border p-3 w-full mb-4"
placeholder="Email"
/>


<textarea
className="border p-3 w-full mb-4"
placeholder="Message"
/>


<button className="bg-blue-600 text-white px-6 py-3 rounded">
Send Message
</button>


</div>

</div>

)

}

export default Contact;