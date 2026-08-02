"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockEmployee } from "@/utils/mockEmployee";

export default function ReviewEmployee() {
  return (
    <Tabs defaultValue="overview" className="mt-6">

      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="licenses">Licenses</TabsTrigger>
        <TabsTrigger value="groups">Groups</TabsTrigger>
        <TabsTrigger value="devices">Devices</TabsTrigger>
        <TabsTrigger value="teams">Teams</TabsTrigger>
      </TabsList>

      <TabsContent value="overview">
        <div className="bg-white rounded-xl p-6 shadow mt-4">
          <p><strong>Name:</strong> {mockEmployee.displayName}</p>
          <p><strong>Email:</strong> {mockEmployee.email}</p>
          <p><strong>Department:</strong> {mockEmployee.department}</p>
          <p><strong>Manager:</strong> {mockEmployee.manager}</p>
          <p><strong>Job Title:</strong> {mockEmployee.title}</p>
        </div>
      </TabsContent>

      <TabsContent value="licenses">
        <div className="bg-white rounded-xl p-6 shadow mt-4">
          {mockEmployee.licenses.map((license) => (
            <p key={license}>• {license}</p>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="groups">
        <div className="bg-white rounded-xl p-6 shadow mt-4">
          <p>Finance Users</p>
          <p>VPN Users</p>
          <p>Power BI Users</p>
          <p>Microsoft Intune Users</p>
        </div>
      </TabsContent>

      <TabsContent value="devices">
        <div className="bg-white rounded-xl p-6 shadow mt-4">
          <p>Dell Latitude 7440</p>
          <p>iPhone 15</p>
        </div>
      </TabsContent>

      <TabsContent value="teams">
        <div className="bg-white rounded-xl p-6 shadow mt-4">
          <p>Finance Team</p>
          <p>Budget Planning</p>
        </div>
      </TabsContent>

    </Tabs>
  );
}