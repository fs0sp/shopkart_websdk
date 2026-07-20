// Adobe Experience Platform (AEP) — Adobe Client Data Layer (ACDL) bridge.
//
// The app pushes events into window.adobeDataLayer using push(). This is what
// triggers your ACDL Rules in the Tag property, which run the Web SDK
// "Send Event" action -> the actual network call to AEP Edge.
//
// IMPORTANT: Use push() — never index assignment (adobeDataLayer[0] = ...) or
// adobeDataLayer.length = 0. The ACDL extension overrides push() to detect
// events; direct index writes bypass it, so no Rule fires and NO network call
// is made. To read the "latest" value in a Data Element, use ACDL computed
// state (path-based), which always reflects the most recent push regardless of
// array position — see the notes at the bottom of this file.

const DATA_LAYER = 'adobeDataLayer'

function getDataLayer() {
  // The ACDL extension normally initializes this; the shim guards against an
  // early push before Tags finishes loading.
  window[DATA_LAYER] = window[DATA_LAYER] || []
  return window[DATA_LAYER]
}

/**
 * Push a "login" event (with the user's email) so the ACDL login Rule fires.
 *
 * @param {string} email - The logged-in user's email address.
 */
export function pushLoginEvent(email) {
  try {
    getDataLayer().push({
      event: 'login',
      user: {
        email,
        loginTimestamp: new Date().toISOString(),
      },
    })
    console.info('[AEP] Pushed "login" event to adobeDataLayer for', email)
  } catch (err) {
    // Analytics must never break the login flow.
    console.error('[AEP] Failed to push login event:', err)
  }
}

/**
 * Push a "viewProduct" event so the ACDL product-view Rule fires.
 *
 * @param {object} product - The product being viewed.
 */
export function pushViewProductEvent(product) {
  try {
    getDataLayer().push({
      event: 'viewProduct',
      product: {
        id: product.id,
        name: product.name,
        price: product.price,
        category: product.category,
      },
    })
    console.info('[AEP] Pushed "viewProduct" event to adobeDataLayer for', product.name)
  } catch (err) {
    // Analytics must never break the browsing flow.
    console.error('[AEP] Failed to push viewProduct event:', err)
  }
}

// ---------------------------------------------------------------------------
// Reading the "latest" values in AEP (Data Elements):
//
//   Use an "Adobe Client Data Layer" Data Element with Computed State and a
//   path — it always returns the most recent value, no matter the array size:
//
//     user.email        -> latest login email
//     product.name      -> latest viewed product name
//     product.id        -> latest viewed product id
//
//   In the console you can inspect merged state via:
//     window.adobeDataLayer.getState()            // whole state
//     window.adobeDataLayer.getState('user.email')
// ---------------------------------------------------------------------------
