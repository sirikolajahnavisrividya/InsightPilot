
const POWER_BI_API = "https://api.powerbi.com/v1.0/myorg";

export interface PowerBIWorkspace {
  id: string;
  name: string;
}

export interface PowerBIDataset {
  id: string;
  name: string;
  configuredBy?: string;
}

async function powerBIRequest<T>(
  endpoint: string,
  accessToken: string
): Promise<T> {
  if (!accessToken.trim()) {
    throw new Error("A valid Microsoft access token is required.");
  }

  const response = await fetch(`${POWER_BI_API}${endpoint}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(
      `Power BI API request failed with status ${response.status}.`
    );
  }

  return (await response.json()) as T;
}

export async function getWorkspaces(
  accessToken: string
): Promise<PowerBIWorkspace[]> {
  const result = await powerBIRequest<{
    value: PowerBIWorkspace[];
  }>("/groups", accessToken);

  return result.value;
}

export async function getDatasets(
  workspaceId: string,
  accessToken: string
): Promise<PowerBIDataset[]> {
  const result = await powerBIRequest<{
    value: PowerBIDataset[];
  }>(
    `/groups/${encodeURIComponent(workspaceId)}/datasets`,
    accessToken
  );

  return result.value;
}
