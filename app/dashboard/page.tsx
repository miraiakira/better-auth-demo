"use client";

import { authClient } from '@/lib/auth-client';
import React from 'react'

const DashboardPage = () => {
  const signOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          alert("You have been signed out successfully.");
        },
      },
    });
  }
  return (
    <div>
      <h1>Dashboard</h1>
      <button onClick={signOut}>Sign Out</button>
    </div>
  )
}

export default DashboardPage