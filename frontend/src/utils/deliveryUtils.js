const pincodePrefixRegions = {
  11: { city: "New Delhi", state: "Delhi", days: 2 },
  12: { city: "Gurugram", state: "Haryana", days: 3 },
  20: { city: "Noida", state: "Uttar Pradesh", days: 3 },
  30: { city: "Jaipur", state: "Rajasthan", days: 4 },
  38: { city: "Ahmedabad", state: "Gujarat", days: 4 },
  40: { city: "Mumbai", state: "Maharashtra", days: 2 },
  41: { city: "Pune", state: "Maharashtra", days: 3 },
  50: { city: "Hyderabad", state: "Telangana", days: 3 },
  56: { city: "Bengaluru", state: "Karnataka", days: 2 },
  60: { city: "Chennai", state: "Tamil Nadu", days: 2 },
  62: { city: "Madurai", state: "Tamil Nadu", days: 3 },
  63: { city: "Salem", state: "Tamil Nadu", days: 3 },
  64: { city: "Coimbatore", state: "Tamil Nadu", days: 3 },
  68: { city: "Kochi", state: "Kerala", days: 3 },
  70: { city: "Kolkata", state: "West Bengal", days: 3 },
};

const formatDeliveryDate = (daysToAdd) => {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + daysToAdd);

  return targetDate.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
};

export const getDeliveryEstimate = (pincode) => {
  if (!pincode || !/^\d{6}$/.test(pincode)) {
    return {
      days: 4,
      formattedDate: formatDeliveryDate(4),
    };
  }

  const prefix = pincode.slice(0, 2);
  const region = pincodePrefixRegions[prefix];
  const days = region ? region.days : pincode.startsWith("6") ? 3 : 5;

  return {
    days,
    formattedDate: formatDeliveryDate(days),
  };
};

export const lookupPincode = async (pincode) => {
  if (!/^\d{6}$/.test(pincode)) return null;

  try {
    const response = await fetch(
      `https://api.postalpincode.in/pincode/${pincode}`,
    );
    const data = await response.json();
    const postOffice = data?.[0]?.PostOffice?.[0];

    if (data?.[0]?.Status === "Success" && postOffice) {
      return {
        pincode,
        area: postOffice.Name,
        city: postOffice.District || postOffice.Block,
        state: postOffice.State,
        estimate: getDeliveryEstimate(pincode),
      };
    }
  } catch {
    const fallback = pincodePrefixRegions[pincode.slice(0, 2)];
    if (fallback) {
      return {
        pincode,
        area: fallback.city,
        city: fallback.city,
        state: fallback.state,
        estimate: getDeliveryEstimate(pincode),
      };
    }
  }

  const fallback = pincodePrefixRegions[pincode.slice(0, 2)];
  if (fallback) {
    return {
      pincode,
      area: fallback.city,
      city: fallback.city,
      state: fallback.state,
      estimate: getDeliveryEstimate(pincode),
    };
  }

  return null;
};

export const getCurrentLocationAddress = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("Location is not supported in this browser."));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1&accept-language=en`,
            {
              headers: {
                "Accept-Language": "en",
              },
            },
          );
          const data = await response.json();
          const addr = data.address || {};

          const city =
            addr.city ||
            addr.town ||
            addr.village ||
            addr.state_district ||
            addr.county ||
            "";
          const state = addr.state || "";
          const pincode = (addr.postcode || "").replace(/\D/g, "").slice(0, 6);
          const lineParts = [
            addr.house_number,
            addr.road,
            addr.suburb || addr.neighbourhood,
          ].filter(Boolean);

          resolve({
            addressLine: lineParts.join(", ") || data.display_name || "",
            city,
            state,
            pincode,
          });
        } catch {
          reject(
            new Error(
              "Unable to detect address from location. Please enter manually.",
            ),
          );
        }
      },
      () => {
        reject(
          new Error(
            "Location permission denied. Please allow location access or enter pincode.",
          ),
        );
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  });
