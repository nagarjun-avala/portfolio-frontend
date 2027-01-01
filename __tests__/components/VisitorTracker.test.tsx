import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/country/route";
import VisitorTracker from "@/components/VisitorTracker";

beforeEach(() => sessionStorage.clear());
afterEach(() => vi.unstubAllGlobals());

/** Renders the tracker and returns the visit it sent. */
async function trackedVisit(country: () => Promise<Response>) {
  const fetchMock = vi.fn((url: string, init?: RequestInit) => {
    void init;
    return url === "/api/country" ? country() : Promise.resolve(Response.json({ success: true }));
  });
  vi.stubGlobal("fetch", fetchMock);
  render(<VisitorTracker />);
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2));
  const [url, init] = fetchMock.mock.calls[1];
  expect(url).toMatch(/\/visitors$/);
  return JSON.parse(String(init?.body));
}

it("sends the visitor's country with the visit", async () => {
  const request = new Request("http://localhost/api/country", { headers: { "x-vercel-ip-country": "IN" } });
  const visit = await trackedVisit(() => Promise.resolve(GET(request)));
  expect(visit).toMatchObject({ page: "/", country: "IN" });
});

it("still records the visit when the country can't be found", async () => {
  const visit = await trackedVisit(() => Promise.reject(new Error("offline")));
  expect(visit).toMatchObject({ page: "/", country: null });
});
