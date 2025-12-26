import { pgTable, unique, pgEnum, serial, varchar, text, numeric, boolean, timestamp, uuid, bigint, index, foreignKey, integer, char, uniqueIndex, time, date, json, primaryKey } from "drizzle-orm/pg-core"
  import { sql } from "drizzle-orm"

export const factorType = pgEnum("factor_type", ['phone', 'webauthn', 'totp'])
export const factorStatus = pgEnum("factor_status", ['verified', 'unverified'])
export const aalLevel = pgEnum("aal_level", ['aal3', 'aal2', 'aal1'])
export const codeChallengeMethod = pgEnum("code_challenge_method", ['plain', 's256'])
export const oneTimeTokenType = pgEnum("one_time_token_type", ['phone_change_token', 'email_change_token_current', 'email_change_token_new', 'recovery_token', 'reauthentication_token', 'confirmation_token'])
export const oauthRegistrationType = pgEnum("oauth_registration_type", ['manual', 'dynamic'])
export const action = pgEnum("action", ['ERROR', 'TRUNCATE', 'DELETE', 'UPDATE', 'INSERT'])
export const buckettype = pgEnum("buckettype", ['ANALYTICS', 'STANDARD'])
export const equalityOp = pgEnum("equality_op", ['in', 'gte', 'gt', 'lte', 'lt', 'neq', 'eq'])


export const plans = pgTable("plans", {
	planId: serial("plan_id").primaryKey().notNull(),
	name: varchar("name", { length: 100 }).notNull(),
	description: text("description"),
	price: numeric("price", { precision: 10, scale:  2 }),
	billingCycle: varchar("billing_cycle", { length: 255 }),
	isActive: boolean("is_active").default(true),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
},
(table) => {
	return {
		plansNameKey: unique("plans_name_key").on(table.name),
	}
});

export const modules = pgTable("modules", {
	moduleId: serial("module_id").primaryKey().notNull(),
	moduleName: varchar("module_name", { length: 100 }).notNull(),
	moduleKey: varchar("module_key", { length: 50 }).notNull(),
	description: text("description"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		modulesModuleNameKey: unique("modules_module_name_key").on(table.moduleName),
		modulesModuleKeyKey: unique("modules_module_key_key").on(table.moduleKey),
	}
});

export const drizzleMigrations = pgTable("_drizzle_migrations", {
	id: serial("id").primaryKey().notNull(),
	hash: text("hash").notNull(),
	// You can use { mode: "bigint" } if numbers are exceeding js number limitations
	createdAt: bigint("created_at", { mode: "number" }).notNull(),
});

export const apiKeys = pgTable("api_keys", {
	apiKeyId: uuid("api_key_id").defaultRandom().primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId, { onDelete: "cascade" } ),
	name: varchar("name", { length: 120 }).notNull(),
	secretHash: text("secret_hash").notNull(),
	lastFour: char("last_four", { length: 4 }).notNull(),
	scopes: text("scopes").array().notNull().default(sql`ARRAY['appointments:read'::text]`),
	lastUsedAt: timestamp("last_used_at", { mode: 'string' }),
	expiresAt: timestamp("expires_at", { mode: 'string' }),
	revokedAt: timestamp("revoked_at", { mode: 'string' }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
},
(table) => {
	return {
		businessIdIdx: index("api_keys_business_id_idx").on(table.businessId),
		lastUsedAtIdx: index("api_keys_last_used_at_idx").on(table.lastUsedAt),
	}
});

export const businessUnitHours = pgTable("business_unit_hours", {
	businessUnitHourId: serial("business_unit_hour_id").primaryKey().notNull(),
	businessUnitId: integer("business_unit_id").notNull(),
	dayOfWeek: integer("day_of_week").notNull(),
	openingTime: time("opening_time"),
	closingTime: time("closing_time"),
	isClosed: boolean("is_closed").default(false).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
},
(table) => {
	return {
		businessUnitIdDayOfWeekUnique: uniqueIndex("business_unit_hours_business_unit_id_day_of_week_unique").on(table.businessUnitId, table.dayOfWeek),
		idxBusinessUnitHoursBusinessUnitId: index("idx_business_unit_hours_business_unit_id").on(table.businessUnitId),
	}
});

export const permissions = pgTable("permissions", {
	permissionId: serial("permission_id").primaryKey().notNull(),
	permissionName: varchar("permission_name", { length: 100 }).notNull(),
	slug: varchar("slug", { length: 255 }).notNull(),
	description: text("description"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		permissionsPermissionNameKey: unique("permissions_permission_name_key").on(table.permissionName),
		permissionsSlugKey: unique("permissions_slug_key").on(table.slug),
	}
});

export const serviceCategories = pgTable("service_categories", {
	serviceCategorieId: serial("service_categorie_id").primaryKey().notNull(),
	marketVerticalId: integer("market_vertical_id"),
	businessId: integer("business_id").references(() => businesses.businessId, { onDelete: "cascade" } ),
	businessUnitId: integer("business_unit_id").references(() => businessUnits.businessUnitId, { onDelete: "set null" } ),
	name: varchar("name", { length: 255 }).notNull(),
	isActive: boolean("is_active").default(true),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const patientFeedbacks = pgTable("patient_feedbacks", {
	patientFeedbackId: serial("patient_feedback_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull(),
	businessUnitId: integer("business_unit_id").notNull(),
	appointmentId: integer("appointment_id"),
	userPatientId: uuid("user_patient_id").notNull(),
	rating: integer("rating"),
	comment: text("comment"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const professionalSchedules = pgTable("professional_schedules", {
	professionalScheduleId: serial("professional_schedule_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull(),
	businessUnitId: integer("business_unit_id").notNull(),
	userId: uuid("user_id").references(() => users.userId),
	userProfessionalId: integer("user_professional_id").notNull().references(() => userProfessionals.userProfessionalId, { onDelete: "set null", onUpdate: "cascade" } ),
	dayOfWeek: integer("day_of_week").notNull(),
	periodType: varchar("period_type", { length: 20 }).default(sql`'morning'::character varying`).notNull(),
	startTime: time("start_time").notNull(),
	endTime: time("end_time").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const scheduleOverrides = pgTable("schedule_overrides", {
	scheduleOverrideId: serial("schedule_override_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull(),
	businessUnitId: integer("business_unit_id").notNull(),
	userProfessionalId: uuid("user_professional_id").notNull(),
	startTime: timestamp("start_time", { mode: 'string' }).notNull(),
	endTime: timestamp("end_time", { mode: 'string' }).notNull(),
	reason: varchar("reason", { length: 255 }),
	notes: text("notes"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
});

export const businessUnits = pgTable("business_units", {
	businessUnitId: serial("business_unit_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	name: varchar("name", { length: 255 }).notNull(),
	email: varchar("email", { length: 255 }).notNull(),
	phone: varchar("phone", { length: 20 }),
	address: text("address"),
	timezone: varchar("timezone", { length: 50 }).default(sql`'America/Sao_Paulo'::character varying`),
	openingTime: time("opening_time"),
	closingTime: time("closing_time"),
	currency: varchar("currency", { length: 10 }).default(sql`'BRL'::character varying`),
	taxRate: numeric("tax_rate", { precision: 5, scale:  2 }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		businessUnitsEmailKey: unique("business_units_email_key").on(table.email),
	}
});

export const notificationSettings = pgTable("notification_settings", {
	notificationSettingId: serial("notification_setting_id").primaryKey().notNull(),
	businessUnitId: integer("business_unit_id").references(() => businessUnits.businessUnitId),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	userId: uuid("user_id").references(() => users.userId),
	emailAlerts: boolean("email_alerts").default(true),
	msgAlerts: boolean("msg_alerts").default(false),
	appointmentReminders: boolean("appointment_reminders").default(true),
	marketingEmails: boolean("marketing_emails").default(false),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		notificationSettingsBusinessUnitIdKey: unique("notification_settings_business_unit_id_key").on(table.businessUnitId),
	}
});

export const users = pgTable("users", {
	userId: uuid("user_id").defaultRandom().primaryKey().notNull(),
	authUserId: uuid("auth_user_id"),
	fullName: varchar("full_name", { length: 255 }).notNull(),
	cpf: varchar("cpf", { length: 14 }),
	email: varchar("email", { length: 255 }).notNull(),
	phone: varchar("phone", { length: 20 }),
	birthDate: date("birth_date"),
	avatarUrl: varchar("avatar_url", { length: 255 }),
	lastLoginAt: timestamp("last_login_at", { mode: 'string' }),
	isActive: boolean("is_active").default(true),
	emailVerifiedAt: timestamp("email_verified_at", { mode: 'string' }),
	forceClearCache: boolean("force_clear_cache").default(false),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		usersAuthUserIdKey: unique("users_auth_user_id_key").on(table.authUserId),
		usersCpfKey: unique("users_cpf_key").on(table.cpf),
		usersEmailKey: unique("users_email_key").on(table.email),
	}
});

export const systemNotifications = pgTable("system_notifications", {
	notificationId: serial("notification_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").references(() => businessUnits.businessUnitId),
	userId: uuid("user_id").notNull(),
	title: varchar("title", { length: 255 }).notNull(),
	message: text("message").notNull(),
	type: varchar("type", { length: 50 }).default(sql`'info'::character varying`).notNull(),
	status: varchar("status", { length: 50 }).default(sql`'unread'::character varying`).notNull(),
	categoryLookupId: integer("category_lookup_id").notNull().references(() => lookups.lookupId),
	subcategoryLookupId: integer("subcategory_lookup_id").references(() => lookups.lookupId),
	readAt: timestamp("read_at", { mode: 'string' }),
	relatedEntityType: varchar("related_entity_type", { length: 50 }),
	relatedEntityId: integer("related_entity_id"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		idxSystemNotificationsBusiness: index("idx_system_notifications_business").on(table.businessId),
		idxSystemNotificationsUser: index("idx_system_notifications_user").on(table.userId),
		idxSystemNotificationsStatus: index("idx_system_notifications_status").on(table.status),
		idxSystemNotificationsCategory: index("idx_system_notifications_category").on(table.categoryLookupId),
	}
});

export const memberships = pgTable("memberships", {
	membershipId: integer("membership_id").primaryKey().notNull(),
	userId: uuid("user_id").notNull().references(() => users.userId),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").references(() => businessUnits.businessUnitId),
	roleId: integer("role_id").notNull().references(() => roles.roleId),
	status: varchar("status", { length: 255 }).default(sql`'active'::character varying`).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		idxMembershipsBusinessId: index("idx_memberships_business_id").on(table.businessId),
		idxMembershipsUserId: index("idx_memberships_user_id").on(table.userId),
		membershipsUserBusinessUnique: unique("memberships_user_business_unique").on(table.userId, table.businessId),
	}
});

export const roles = pgTable("roles", {
	roleId: serial("role_id").primaryKey().notNull(),
	roleName: varchar("role_name", { length: 255 }).notNull(),
	slug: varchar("slug", { length: 255 }).notNull(),
	description: text("description"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		rolesRoleNameKey: unique("roles_role_name_key").on(table.roleName),
		rolesSlugKey: unique("roles_slug_key").on(table.slug),
	}
});

export const userPatients = pgTable("user_patients", {
	userPatientId: serial("user_patient_id").primaryKey().notNull(),
	userId: uuid("user_id").notNull().references(() => users.userId),
	emergencyContactName: varchar("emergency_contact_name", { length: 255 }),
	emergencyContactPhone: varchar("emergency_contact_phone", { length: 20 }),
	notesPrivate: text("notes_private"),
	notesPublic: text("notes_public"),
	origin: varchar("origin", { length: 255 }),
	addressStreet: varchar("address_street", { length: 255 }),
	addressNumber: varchar("address_number", { length: 20 }),
	addressComplement: varchar("address_complement", { length: 255 }),
	addressNeighborhood: varchar("address_neighborhood", { length: 255 }),
	addressCity: varchar("address_city", { length: 255 }),
	addressState: varchar("address_state", { length: 2 }),
	addressZipCode: varchar("address_zip_code", { length: 10 }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		userPatientsUserIdKey: unique("user_patients_user_id_key").on(table.userId),
	}
});

export const userProfessionals = pgTable("user_professionals", {
	userProfessionalId: serial("user_professional_id").primaryKey().notNull(),
	userId: uuid("user_id").notNull().references(() => users.userId),
	bio: text("bio"),
	specialization: varchar("specialization", { length: 255 }),
	licenseNumber: varchar("license_number", { length: 50 }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		userProfessionalsUserIdKey: unique("user_professionals_user_id_key").on(table.userId),
	}
});

export const anamnesisQuestions = pgTable("anamnesis_questions", {
	anamnesisQuestionId: serial("anamnesis_question_id").primaryKey().notNull(),
	marketVerticalId: integer("market_vertical_id").references(() => marketVerticals.marketVerticalId),
	createdByBusinessId: integer("created_by_business_id").references(() => businesses.businessId),
	createdByBusinessUnitId: integer("created_by_business_unit_id").references(() => businessUnits.businessUnitId),
	questionText: text("question_text").notNull(),
	questionType: varchar("question_type", { length: 50 }).notNull(),
	options: json("options"),
	displayOrder: integer("display_order").default(0).notNull(),
	isRequired: boolean("is_required").default(false).notNull(),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const anamnesisQuestionScopes = pgTable("anamnesis_question_scopes", {
	scopeId: serial("scope_id").primaryKey().notNull(),
	questionId: integer("question_id").notNull().references(() => anamnesisQuestions.anamnesisQuestionId),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").references(() => businessUnits.businessUnitId),
	questionTextCustom: text("question_text_custom"),
	optionsCustom: json("options_custom"),
	isRequiredCustom: boolean("is_required_custom"),
	displayOrder: integer("display_order").default(0).notNull(),
	isActive: boolean("is_active").default(true),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow(),
	questionTypeCustom: text("question_type_custom"),
},
(table) => {
	return {
		idxScopesActive: index("idx_scopes_active").on(table.isActive),
		idxScopesBusiness: index("idx_scopes_business").on(table.businessId),
		idxScopesUnit: index("idx_scopes_unit").on(table.businessUnitId),
		idxScopesQuestion: index("idx_scopes_question").on(table.questionId),
		idxScopesOrder: index("idx_scopes_order").on(table.businessId, table.businessUnitId, table.displayOrder),
		uniqueQuestionScope: uniqueIndex("unique_question_scope").on(table.businessId, table.questionId),
	}
});

export const anamnesisAnswers = pgTable("anamnesis_answers", {
	anamnesisAnswerId: serial("anamnesis_answer_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	userPatientId: uuid("user_patient_id").notNull().references(() => users.userId),
	anamnesisQuestionId: integer("anamnesis_question_id").notNull().references(() => anamnesisQuestions.anamnesisQuestionId),
	answerValue: text("answer_value").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		anamnesisAnswersUserPatientIdAnamnesisQuestionIdUnique: unique("anamnesis_answers_user_patient_id_anamnesis_question_id_unique").on(table.userPatientId, table.anamnesisQuestionId),
	}
});

export const services = pgTable("services", {
	serviceId: serial("service_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId, { onDelete: "cascade" } ),
	businessUnitId: integer("business_unit_id").references(() => businessUnits.businessUnitId, { onDelete: "set null" } ),
	serviceCategorieId: integer("service_categorie_id").references(() => serviceCategories.serviceCategorieId, { onDelete: "set null" } ),
	name: varchar("name", { length: 255 }).notNull(),
	description: text("description"),
	durationMinutes: integer("duration_minutes").notNull(),
	price: numeric("price", { precision: 10, scale:  2 }).notNull(),
	pricePromotional: numeric("price_promotional", { precision: 10, scale:  2 }),
	minSessions: integer("min_sessions").default(1).notNull(),
	maxSessions: integer("max_sessions").default(1).notNull(),
	sessionFrequencyNotes: varchar("session_frequency_notes", { length: 255 }),
	preServiceRecommendations: text("pre_service_recommendations"),
	postServiceRecommendations: text("post_service_recommendations"),
	isActive: boolean("is_active").default(true),
	isPackageOnly: boolean("is_package_only").default(false),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const servicePackages = pgTable("service_packages", {
	servicePackageId: serial("service_package_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId),
	name: varchar("name", { length: 255 }).notNull(),
	description: text("description"),
	totalPrice: numeric("total_price", { precision: 10, scale:  2 }).notNull(),
	discountAmount: numeric("discount_amount", { precision: 10, scale:  2 }).default('0'),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const servicePackageItems = pgTable("service_package_items", {
	servicePackageItemId: serial("service_package_item_id").primaryKey().notNull(),
	servicePackageId: integer("service_package_id").notNull().references(() => servicePackages.servicePackageId),
	serviceId: integer("service_id").notNull().references(() => services.serviceId),
	quantity: integer("quantity").default(1).notNull(),
	unitPrice: numeric("unit_price", { precision: 10, scale:  2 }).default('0').notNull(),
	discountAmount: numeric("discount_amount", { precision: 10, scale:  2 }).default('0'),
	totalPrice: numeric("total_price", { precision: 10, scale:  2 }).default('0').notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const sales = pgTable("sales", {
	saleId: serial("sale_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId),
	userPatientId: uuid("user_patient_id").notNull().references(() => users.userId),
	totalAmount: numeric("total_amount", { precision: 10, scale:  2 }).notNull(),
	discountAmount: numeric("discount_amount", { precision: 10, scale:  2 }).default('0'),
	finalAmount: numeric("final_amount", { precision: 10, scale:  2 }).notNull(),
	status: varchar("status", { length: 255 }),
	notes: text("notes"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const saleItems = pgTable("sale_items", {
	saleItemId: serial("sale_item_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId),
	saleId: integer("sale_id").notNull().references(() => sales.saleId),
	serviceId: integer("service_id").references(() => services.serviceId),
	quantity: integer("quantity").default(1).notNull(),
	unitPrice: numeric("unit_price", { precision: 10, scale:  2 }).notNull(),
	totalPrice: numeric("total_price", { precision: 10, scale:  2 }).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const transactions = pgTable("transactions", {
	transactionId: serial("transaction_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId),
	saleId: integer("sale_id").notNull().references(() => sales.saleId),
	amount: numeric("amount", { precision: 10, scale:  2 }).notNull(),
	paymentMethod: varchar("payment_method", { length: 255 }).notNull(),
	status: varchar("status", { length: 255 }).default(sql`'Pending'::character varying`).notNull(),
	transactionDate: timestamp("transaction_date", { mode: 'string' }).notNull(),
	externalPaymentId: varchar("external_payment_id", { length: 255 }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const appointments = pgTable("appointments", {
	appointmentId: serial("appointment_id").primaryKey().notNull(),
	userPatientId: uuid("user_patient_id").notNull().references(() => users.userId),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId),
	userProfessionalId: uuid("user_professional_id").notNull().references(() => users.userId),
	serviceId: integer("service_id").notNull().references(() => services.serviceId),
	saleItemId: integer("sale_item_id").references(() => saleItems.saleItemId),
	startTime: timestamp("start_time", { mode: 'string' }).notNull(),
	endTime: timestamp("end_time", { mode: 'string' }).notNull(),
	serviceStartTime: timestamp("service_start_time", { mode: 'string' }),
	serviceEndTime: timestamp("service_end_time", { mode: 'string' }),
	status: varchar("status", { length: 255 }).default(sql`'Pending'::character varying`).notNull(),
	source: varchar("source", { length: 255 }),
	notesPrivate: text("notes_private"),
	notesPublic: text("notes_public"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const calendarIntegrations = pgTable("calendar_integrations", {
	calendarIntegrationId: serial("calendar_integration_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId),
	userId: uuid("user_id"),
	integrationType: varchar("integration_type", { length: 255 }).notNull(),
	provider: varchar("provider", { length: 255 }).notNull(),
	accessToken: text("access_token").notNull(),
	refreshToken: text("refresh_token").notNull(),
	tokenExpiry: timestamp("token_expiry", { mode: 'string' }).notNull(),
	calendarId: varchar("calendar_id", { length: 255 }).notNull(),
	lastSyncStatus: varchar("last_sync_status", { length: 50 }),
	lastSyncError: text("last_sync_error"),
	isActive: boolean("is_active").default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
});

export const appointmentIntegrations = pgTable("appointment_integrations", {
	appointmentIntegrationId: serial("appointment_integration_id").primaryKey().notNull(),
	businessId: integer("business_id").notNull().references(() => businesses.businessId),
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId),
	appointmentId: integer("appointment_id").notNull().references(() => appointments.appointmentId),
	calendarIntegrationId: integer("calendar_integration_id").notNull().references(() => calendarIntegrations.calendarIntegrationId),
	externalEventId: varchar("external_event_id", { length: 255 }).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		appointmentIntegrationsAppointmentIdCalendarIntegrationId: unique("appointment_integrations_appointment_id_calendar_integration_id").on(table.appointmentId, table.calendarIntegrationId),
	}
});

export const businesses = pgTable("businesses", {
	businessId: serial("business_id").primaryKey().notNull(),
	marketVerticalId: integer("market_vertical_id").notNull().references(() => marketVerticals.marketVerticalId),
	name: varchar("name", { length: 255 }).notNull(),
	planId: integer("plan_id").references(() => plans.planId),
	domain: varchar("domain", { length: 255 }),
	slug: varchar("slug", { length: 100 }),
	colors: json("colors"),
	images: json("images"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		domainUnique: uniqueIndex("businesses_domain_unique").on(table.domain),
		slugUnique: uniqueIndex("businesses_slug_unique").on(table.slug),
		businessesNameKey: unique("businesses_name_key").on(table.name),
	}
});

export const marketVerticals = pgTable("market_verticals", {
	marketVerticalId: serial("market_vertical_id").primaryKey().notNull(),
	name: varchar("name", { length: 100 }).notNull(),
	key: varchar("key", { length: 50 }).notNull(),
	isActive: boolean("is_active").default(true),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		marketVerticalsNameKey: unique("market_verticals_name_key").on(table.name),
		marketVerticalsKeyKey: unique("market_verticals_key_key").on(table.key),
	}
});

export const lookups = pgTable("lookups", {
	lookupId: serial("lookup_id").primaryKey().notNull(),
	type: varchar("type", { length: 100 }).notNull(),
	value: varchar("value", { length: 100 }).notNull(),
	label: varchar("label", { length: 255 }).notNull(),
	displayOrder: integer("display_order").default(0),
	isActive: boolean("is_active").default(true),
	metadata: json("metadata"),
	colorHex: varchar("color_hex", { length: 9 }),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
},
(table) => {
	return {
		typeValueUnique: uniqueIndex("lookups_type_value_unique").on(table.type, table.value),
		idxLookupsType: index("idx_lookups_type").on(table.type),
	}
});

export const planModules = pgTable("plan_modules", {
	planId: integer("plan_id").notNull().references(() => plans.planId),
	moduleId: integer("module_id").notNull().references(() => modules.moduleId),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	metadata: json("metadata"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		planModulesPlanIdModuleIdPk: primaryKey({ columns: [table.planId, table.moduleId], name: "plan_modules_plan_id_module_id_pk"})
	}
});

export const businessPlanModules = pgTable("business_plan_modules", {
	businessId: integer("business_id").notNull().references(() => businesses.businessId, { onDelete: "cascade" } ),
	planId: integer("plan_id").notNull().references(() => plans.planId, { onDelete: "cascade" } ),
	moduleId: integer("module_id").notNull().references(() => modules.moduleId, { onDelete: "cascade" } ),
	metadata: json("metadata"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		businessPlanModulesPk: primaryKey({ columns: [table.businessId, table.planId, table.moduleId], name: "business_plan_modules_pk"})
	}
});

export const businessUnitPlanModules = pgTable("business_unit_plan_modules", {
	businessUnitId: integer("business_unit_id").notNull().references(() => businessUnits.businessUnitId, { onDelete: "cascade" } ),
	planId: integer("plan_id").notNull().references(() => plans.planId, { onDelete: "cascade" } ),
	moduleId: integer("module_id").notNull().references(() => modules.moduleId, { onDelete: "cascade" } ),
	metadata: json("metadata"),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		businessUnitPlanModulesPk: primaryKey({ columns: [table.businessUnitId, table.planId, table.moduleId], name: "business_unit_plan_modules_pk"})
	}
});

export const professionalServices = pgTable("professional_services", {
	userProfessionalId: uuid("user_professional_id").notNull().references(() => users.userId, { onDelete: "cascade" } ),
	serviceId: integer("service_id").notNull().references(() => services.serviceId, { onDelete: "cascade" } ),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
},
(table) => {
	return {
		professionalServicesUserProfessionalIdServiceIdPk: primaryKey({ columns: [table.userProfessionalId, table.serviceId], name: "professional_services_user_professional_id_service_id_pk"})
	}
});

export const rolePermissions = pgTable("role_permissions", {
	roleId: integer("role_id").notNull(),
	permissionId: integer("permission_id").notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	createdBy: uuid("created_by"),
	updatedAt: timestamp("updated_at", { mode: 'string' }),
	updatedBy: uuid("updated_by"),
	deletedAt: timestamp("deleted_at", { mode: 'string' }),
	deletedBy: uuid("deleted_by"),
},
(table) => {
	return {
		rolePermissionsRoleIdPermissionIdPk: primaryKey({ columns: [table.roleId, table.permissionId], name: "role_permissions_role_id_permission_id_pk"})
	}
});