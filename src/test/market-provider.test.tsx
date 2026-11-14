import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MarketProvider, useMarket } from "@/lib/market";

afterEach(cleanup);
function Consumer() {
  const market = useMarket();
  return <><output aria-label="Saved products">{market.favorites.length}</output><button onClick={() => market.toggleFavorite("aguacate")}>Save</button></>;
}
describe("Market provider", () => {
  it("keeps the shared state accessible when its tree re-renders", () => {
    const view = render(<MarketProvider><Consumer /></MarketProvider>);
    fireEvent.click(screen.getByText("Save"));
    view.rerender(<MarketProvider><Consumer /></MarketProvider>);
    expect(screen.getByLabelText("Saved products").textContent).toBe("1");
  });
});