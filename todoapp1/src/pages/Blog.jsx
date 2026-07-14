function Blog(){

const posts=[
 {
 title:"React Router Guide",
 text:"Learn how to create multiple pages using React Router DOM."
 },
 {
 title:"API Integration",
 text:"How to connect frontend applications with APIs."
 },
 {
 title:"Tailwind CSS",
 text:"Create beautiful UI designs quickly."
 }
];


return(

<div className="min-h-screen bg-gray-100 dark:bg-gray-950">

<h1 className="text-5xl font-bold text-center mb-12">
Latest Blogs
</h1>


<div className="grid md:grid-cols-3 gap-8">

{
posts.map(post=>(

<div className="bg-white p-8 rounded-xl shadow">

<h2 className="text-2xl font-bold">
{post.title}
</h2>

<p className="text-gray-600 mt-4">
{post.text}
</p>


<button className="mt-5 bg-blue-600 text-white px-5 py-2 rounded">
Read More
</button>


</div>

))
}

</div>

</div>

)

}

export default Blog;