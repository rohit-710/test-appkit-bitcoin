'use client'

import { projectId, bitcoinAdapter } from '@/config'
import { createAppKit } from '@reown/appkit/react' 
import { bitcoin, bitcoinTestnet } from '@reown/appkit/networks'
import { useAppKitConnections } from "@reown/appkit/react";

import React, { type ReactNode } from 'react'

if (!projectId) {
  throw new Error('Project ID is not defined')
}

// Create the modal
const modal = createAppKit({
  adapters: [bitcoinAdapter].filter(Boolean),
  projectId,
  networks: [bitcoin, bitcoinTestnet],
  features: {
    analytics: true, // Optional - defaults to your Cloud configuration
    socials: false,
    email: false
  },
  themeMode: 'light'
})

function ContextProvider({ children }: { children: ReactNode}) {
  const { connections } = useAppKitConnections();
  console.log(connections);
  return (
    <div>
    {children}
    </div>
  )
}

export default ContextProvider