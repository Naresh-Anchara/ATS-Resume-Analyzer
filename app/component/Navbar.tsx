import { Link } from "react-router"

const navbar = () => {
  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md w-full">
  <Link to="/">
    <p className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 text-transparent bg-clip-text">
      Resumid
    </p>
  </Link>
  <Link
    to="/upload"
    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition w-fit"
  >
    Upload Resume
  </Link>
</nav>

  )
}

export default navbar

