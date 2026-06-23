export {
  loginAdmin,
  logoutAdmin,
  getAdminSession,
  requireAdmin,
} from "./admin";

export {
  loginUser,
  logoutUser,
  getUserSession,
  requireUser,
  registerUser,
  updateUserProfile,
  type SafeUser,
} from "./user";

import { logoutAdmin } from "./admin";
import { logoutUser } from "./user";

export async function logoutAll() {
  await logoutUser();
  await logoutAdmin();
}
