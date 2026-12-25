
import API from "../utils/axios";

export const getcart = async (user) => {
  const res = await API.get(
    `/food/getcartitems/${user._id}`
  );

  return res.data.data;
};
