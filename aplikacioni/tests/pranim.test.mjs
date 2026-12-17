import test from "node:test";
import assert from "node:assert/strict";

// Model i vogël me të dhëna fiktive për të provuar kontratën e pranimit.
// SQL-ja reale në src/lib/kerkesat.ts zbaton të njëjtat kushte atomikisht.
function pranoKerkese({ actorId, requestId, trips, requests }) {
  const request = requests.find((item) => item.id === requestId);
  const trip = request && trips.find((item) => item.id === request.tripId);

  if (!request || !trip || trip.driverId !== actorId) {
    return { status: 403, request: request ?? null, trip };
  }
  if (request.status !== "ne_pritje" || trip.seats < 1) {
    return { status: 409, request, trip };
  }

  request.status = "pranuar";
  trip.seats -= 1;
  return { status: 200, request, trip };
}

function fixture(seats = 1) {
  return {
    trips: [
      { id: "U7", driverId: "dritoni", seats },
      { id: "U9", driverId: "beni", seats: 1 },
    ],
    requests: [
      { id: "K1", tripId: "U7", status: "ne_pritje" },
      { id: "K2", tripId: "U7", status: "ne_pritje" },
    ],
  };
}

test("pranimi i vlefshëm e konsumon një vend", () => {
  const data = fixture(1);
  const result = pranoKerkese({ actorId: "dritoni", requestId: "K2", ...data });

  assert.equal(result.status, 200);
  assert.equal(result.request.status, "pranuar");
  assert.equal(result.trip.seats, 0);
});

test("pranimi i dytë i vendit të fundit kthen konflikt", () => {
  const data = fixture(1);
  const first = pranoKerkese({ actorId: "dritoni", requestId: "K1", ...data });
  const second = pranoKerkese({ actorId: "dritoni", requestId: "K2", ...data });

  assert.equal(first.status, 200);
  assert.equal(second.status, 409);
  assert.equal(second.request.status, "ne_pritje");
  assert.equal(second.trip.seats, 0);
});

test("shoferi i një udhëtimi tjetër nuk ka leje", () => {
  const data = fixture(1);
  const result = pranoKerkese({ actorId: "beni", requestId: "K2", ...data });

  assert.equal(result.status, 403);
  assert.equal(result.request.status, "ne_pritje");
  assert.equal(result.trip.seats, 1);
});
