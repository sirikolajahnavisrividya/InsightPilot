
import { Router, Request, Response } from "express";

import {
  getWorkspaces,
  getDatasets,
} from "../services/powerbi.service.js";

const router = Router();

function getAccessToken(req: Request): string | null {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }

  return authorization.slice(7).trim() || null;
}

router.get("/workspaces", async (req: Request, res: Response) => {
  try {
    const accessToken = getAccessToken(req);

    if (!accessToken) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required.",
      });
    }

    const workspaces = await getWorkspaces(accessToken);

    return res.status(200).json({
      success: true,
      data: workspaces,
    });
  } catch {
    return res.status(502).json({
      success: false,
      message: "Unable to retrieve Power BI workspaces.",
    });
  }
});

router.get(
  "/workspaces/:workspaceId/datasets",
  async (req: Request, res: Response) => {
    try {
      const accessToken = getAccessToken(req);

      if (!accessToken) {
        return res.status(401).json({
          success: false,
          message: "Authentication token is required.",
        });
      }

      const workspaceId = req.params.workspaceId;

      if (!workspaceId || workspaceId.length > 100) {
        return res.status(400).json({
          success: false,
          message: "Invalid workspace ID.",
        });
      }

      const datasets = await getDatasets(workspaceId, accessToken);

      return res.status(200).json({
        success: true,
        data: datasets,
      });
    } catch {
      return res.status(502).json({
        success: false,
        message: "Unable to retrieve semantic models.",
      });
    }
  }
);

export default router;
