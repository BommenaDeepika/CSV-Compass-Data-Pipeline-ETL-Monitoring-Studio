// Retrieve data from localStorage

export function getStoredData(key, defaultValue = null) {

  try {

    const savedData = localStorage.getItem(key);

    if (savedData === null) {
      return defaultValue;
    }

    return JSON.parse(savedData);

  } catch (error) {

    console.error("Unable to retrieve stored data:", error);

    return defaultValue;

  }
}


// Save data to localStorage

export function setStoredData(key, value) {

  try {

    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;

  } catch (error) {

    console.error("Unable to save data:", error);

    return false;

  }
}


// Remove data from localStorage

export function removeStoredData(key) {

  try {

    localStorage.removeItem(key);

    return true;

  } catch (error) {

    console.error("Unable to remove data:", error);

    return false;

  }
}