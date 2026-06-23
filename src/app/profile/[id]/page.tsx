export default function UserProfile({params}: any) {
    return(
        <div className = "flex flex-col items-center justify-center min-h-screen py-2">
          <h1 className="text-2xl font-bold">Profile </h1>
          <hr />
          <p className="text-4xl">Welcome to your profile page! {params.id}</p>
          <span className="p-2  ml-2rounded bg-orange-500 text-black">{params.id}</span>
        </div>
      )
}