import { catalogeSerive, getCatalougeService } from '../services/catalogue.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';

const upsertCatalogue = asyncHandler(async (req, res) => {
  const payload = req.body;

  // proper validation
  if (
    !payload ||
    (Array.isArray(payload) && payload.length === 0) ||
    (!Array.isArray(payload) && Object.keys(payload).length === 0)
  ) {
    throw new ApiError(400, 'Payload must not be empty');
  }

  const { result } = await catalogeSerive(payload);

  return res.status(201).json(new ApiResponse(201, result, 'Style upserted successfully.'));
});

const catalogue = asyncHandler(async (req, res) => {
  const { result } = await getCatalougeService(req.query);
  return res
    .status(200)
    .json(new ApiResponse(200, result, 'Catalogue Details Fetched Successfully.'));
});

export { upsertCatalogue, catalogue };
