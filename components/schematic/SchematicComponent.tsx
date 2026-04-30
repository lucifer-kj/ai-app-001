import { getTemporaryAccessToken } from '@/actions/getTemporaryAccessToken';
import SchematicEmbedComponent from '@/components/schematic/SchematicEmbed';
import React from 'react'

async function SchematicComponent({ componentId }: { componentId: string }) {
  if (!componentId) {
    return null;
  }

  const accessToken = await getTemporaryAccessToken();

  if (!accessToken) {
    throw new Error("No access token found for user");
  }

  return <SchematicEmbedComponent accessToken={accessToken} componentId={componentId} />
}

export default SchematicComponent;