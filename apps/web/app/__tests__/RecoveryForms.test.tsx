import { render, screen } from "@testing-library/react";
import OtpClient from "../otp/OtpClient";
import ResetClient from "../reset/ResetClient";

const router = {};
const push = jest.fn();
let guard = "valid";

jest.mock("next/navigation", () => ({
  useRouter: () => router,
  useSearchParams: () => new URLSearchParams({ guard }),
}));
jest.mock("../Components/RouteTransitionProvider", () => ({
  useRouteTransition: () => ({ push }),
}));
jest.mock("@philosophy/api-client", () => ({}));

beforeEach(() => {
  guard = "valid";
  sessionStorage.clear();
  sessionStorage.setItem("resetGuard", guard);
  sessionStorage.setItem("otpAccessGuard", guard);
  sessionStorage.setItem("resetEmail", "reader@example.com");
});

it("hides the reset email and redirects when the guard changes", () => {
  const { rerender } = render(<ResetClient />);
  expect(screen.getByText("reader@example.com")).toBeInTheDocument();
  guard = "invalid";
  rerender(<ResetClient />);
  expect(screen.queryByText("reader@example.com")).toBeNull();
  expect(push).toHaveBeenCalledWith(router, "/login");
});

it("redirects when the reset email is missing", () => {
  sessionStorage.removeItem("resetEmail");
  render(<ResetClient />);
  expect(push).toHaveBeenCalledWith(router, "/login");
});

it("only shows the verification form for a matching guard", () => {
  const { rerender } = render(<OtpClient />);
  expect(screen.getByText("Verify Code")).toBeInTheDocument();
  guard = "invalid";
  rerender(<OtpClient />);
  expect(screen.queryByText("Verify Code")).toBeNull();
  expect(push).toHaveBeenCalledWith(router, "/signup");
});
