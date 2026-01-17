import { createEntityModule } from '@common/entity/moduleFactory'

export const autoModules = {
  businesses: createEntityModule('businesses'),
  business_units: createEntityModule('business_units'),
  notification_settings: createEntityModule('notification_settings'),
}

