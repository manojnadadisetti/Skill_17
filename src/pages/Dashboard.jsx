function Dashboard() {
    const user = localStorage.getItem('user');
    return(
        <div className = "bg-white p-10 rounded-x1 shadow text center">
            <h1 className="text-2xl font-bold">welcome {user}</h1>
            <p className="mt-2 text-gray-600">you are logged in</p>
            <button
            onClick={logoutUser}
            className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
            Logout
            </button>
        </div>
    )
}
export default Dashboard