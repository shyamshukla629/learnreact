function Dashboard(){

return(
    
<div className="min-h-screen bg-gray-100 dark:bg-gray-950">

<h1 className="text-4xl font-bold">
Dashboard
</h1>


<div className="grid md:grid-cols-3 gap-6 mt-10">


<div className="bg-white p-8 shadow rounded">
<h2 className="text-3xl font-bold">120</h2>
<p>Users</p>
</div>


<div className="bg-white p-8 shadow rounded">
<h2 className="text-3xl font-bold">50</h2>
<p>Projects</p>
</div>


<div className="bg-white p-8 shadow rounded">
<h2 className="text-3xl font-bold">20</h2>
<p>Orders</p>
</div>


</div>

</div>

)

}

export default Dashboard;