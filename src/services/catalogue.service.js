import mongoose from 'mongoose';
import { Catalogue } from '../models/catalogueStatus.model.js';
import { ApiError } from '../utils/ApiError.js';

const catalogeSerive = async (payload) => {
  // single ko array me convert kar diya
  if (!Array.isArray(payload)) {
    payload = [payload];
  }

  const bulkOperations = payload.map((item) => {
    const { style_number, step, processBy, status, style_inventory_status } = item;

    return {
      updateOne: {
        filter: { style_number },

        update: {
          // agar document exist nahi karta to create
          $setOnInsert: {
            style_number,
          },

          // progress history add
          $push: {
            progress: {
              step,
              processBy: { name: processBy },
            },
          },

          // optional status update
          ...(status && { $set: { status } }),
          ...(style_inventory_status && {
            $set: { style_inventory_status },
          }),
        },

        upsert: true,
      },
    };
  });

  const result = await Catalogue.bulkWrite(bulkOperations);
  return { result };
};

const getCatalougeService = async (payload) => {
  let { limit, cursor, style_number } = payload;
  limit = parseInt(limit) || 5;
  const query = {};

  if (cursor) {
    const validCuror = mongoose.Types.ObjectId.isValid(cursor);
    if (!validCuror) {
      throw new ApiError(400, 'Invalid cursor');
    }
    query._id = { $lt: cursor };
  }

  if (style_number) {
    query.style_number = style_number;
  }

  const response = await Catalogue.find(query)
    .sort({ _id: -1 })
    .limit(limit + 1);
  const hasNextPage = response.length > limit;

  if (hasNextPage) response.pop();

  const result = {
    count: response.length,
    response,
    nextCursor: hasNextPage ? response[response.length - 1]._id : null,
  };

  return { result };
};

export { catalogeSerive, getCatalougeService };
