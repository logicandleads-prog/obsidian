import { useContext } from "react";
import { AuthContext } from "../context/auth-context";

import PageBreadcrumb from "../components/common/PageBreadCrumb";
import UserMetaCard from "../components/UserProfile/UserMetaCard";
import UserInfoCard from "../components/UserProfile/UserInfoCard";
// import UserAddressCard from "../components/UserProfile/UserAddressCard";
import PageMeta from "../components/common/PageMeta";
import UserAddressCard from "../components/UserProfile/UserAddressCard";

export default function UserProfiles() {
  const auth = useContext(AuthContext);
  console.log("UserProfiles auth context:", auth); // Debugging line to check the auth context  
  return (
    <>
      <PageMeta
        title="React.js Profile Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Profile Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Profile" />
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] lg:p-6">
        <div className="space-y-6">
          <UserMetaCard data={auth} />
          {/* <UserMetaCard /> */}
           <UserInfoCard  data={auth}/>
          {/*<UserAddressCard user={auth}/> */}
          <UserAddressCard />
        </div>
      </div>
    </>
  );
}
