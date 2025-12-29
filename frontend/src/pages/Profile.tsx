const Profile = () => {
  return (
    <div className="max-w-xl mx-auto p-6">  
      <h1 className="text-2xl font-bold mb-4">Profile</h1>

      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <p className="mb-2">
          <strong>Email:</strong> N.A.
        </p>
        <p className="mb-2">
          <strong>Status:</strong> Active
        </p>
        <p className="text-sm text-gray-500">
          Profile editing coming soon...
        </p>
      </div>
    </div>
  );
};

export default Profile;