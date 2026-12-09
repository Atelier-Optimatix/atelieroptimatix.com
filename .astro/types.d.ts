declare module 'astro:content' {
	interface Render {
		'.mdoc': Promise<{
			Content(props: Record<string, any>): import('astro').MarkdownInstance<{}>['Content'];
			headings: import('astro').MarkdownHeading[];
		}>;
	}
}

declare module 'astro:content' {
	interface Render {
		'.md': Promise<{
			Content: import('astro').MarkdownInstance<{}>['Content'];
			headings: import('astro').MarkdownHeading[];
			remarkPluginFrontmatter: Record<string, any>;
		}>;
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[]
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[]
	): Promise<CollectionEntry<C>[]>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"authors": {
"en/shamil-kuruppu.mdoc": {
	id: "en/shamil-kuruppu.mdoc";
  slug: "en/shamil-kuruppu";
  body: string;
  collection: "authors";
  data: any
} & { render(): Render[".mdoc"] };
"es/shamil-kuruppu.mdoc": {
	id: "es/shamil-kuruppu.mdoc";
  slug: "es/shamil-kuruppu";
  body: string;
  collection: "authors";
  data: any
} & { render(): Render[".mdoc"] };
"ms/shamil-kuruppu.mdoc": {
	id: "ms/shamil-kuruppu.mdoc";
  slug: "ms/shamil-kuruppu";
  body: string;
  collection: "authors";
  data: any
} & { render(): Render[".mdoc"] };
};
"docs": {
"en/admissions-applying.mdoc": {
	id: "en/admissions-applying.mdoc";
  slug: "en/admissions-applying";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/admissions-paying-at-the-office.mdoc": {
	id: "en/admissions-paying-at-the-office.mdoc";
  slug: "en/admissions-paying-at-the-office";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/admissions-payment.mdoc": {
	id: "en/admissions-payment.mdoc";
  slug: "en/admissions-payment";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/admissions-prospectus.mdoc": {
	id: "en/admissions-prospectus.mdoc";
  slug: "en/admissions-prospectus";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/admissions-signing-in.mdoc": {
	id: "en/admissions-signing-in.mdoc";
  slug: "en/admissions-signing-in";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-flow-admissions-pipeline.mdoc": {
	id: "en/educonnect-flow-admissions-pipeline.mdoc";
  slug: "en/educonnect-flow-admissions-pipeline";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-flow-substitution-planning.mdoc": {
	id: "en/educonnect-flow-substitution-planning.mdoc";
  slug: "en/educonnect-flow-substitution-planning";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-flow-term-close.mdoc": {
	id: "en/educonnect-flow-term-close.mdoc";
  slug: "en/educonnect-flow-term-close";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-borrowers.mdoc": {
	id: "en/educonnect-library-borrowers.mdoc";
  slug: "en/educonnect-library-borrowers";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-catalogue.mdoc": {
	id: "en/educonnect-library-catalogue.mdoc";
  slug: "en/educonnect-library-catalogue";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-circulation-desk.mdoc": {
	id: "en/educonnect-library-circulation-desk.mdoc";
  slug: "en/educonnect-library-circulation-desk";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-fines.mdoc": {
	id: "en/educonnect-library-fines.mdoc";
  slug: "en/educonnect-library-fines";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-holds.mdoc": {
	id: "en/educonnect-library-holds.mdoc";
  slug: "en/educonnect-library-holds";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-my-library.mdoc": {
	id: "en/educonnect-library-my-library.mdoc";
  slug: "en/educonnect-library-my-library";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-overview.mdoc": {
	id: "en/educonnect-library-overview.mdoc";
  slug: "en/educonnect-library-overview";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-portal.mdoc": {
	id: "en/educonnect-library-portal.mdoc";
  slug: "en/educonnect-library-portal";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-reports.mdoc": {
	id: "en/educonnect-library-reports.mdoc";
  slug: "en/educonnect-library-reports";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-library-stocktake.mdoc": {
	id: "en/educonnect-library-stocktake.mdoc";
  slug: "en/educonnect-library-stocktake";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-list-reports.mdoc": {
	id: "en/educonnect-list-reports.mdoc";
  slug: "en/educonnect-list-reports";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-navigating-the-dashboard.mdoc": {
	id: "en/educonnect-navigating-the-dashboard.mdoc";
  slug: "en/educonnect-navigating-the-dashboard";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-notice-board.mdoc": {
	id: "en/educonnect-notice-board.mdoc";
  slug: "en/educonnect-notice-board";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-overview.mdoc": {
	id: "en/educonnect-overview.mdoc";
  slug: "en/educonnect-overview";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-setting-up-a-new-institute.mdoc": {
	id: "en/educonnect-setting-up-a-new-institute.mdoc";
  slug: "en/educonnect-setting-up-a-new-institute";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-student-search-and-profile.mdoc": {
	id: "en/educonnect-student-search-and-profile.mdoc";
  slug: "en/educonnect-student-search-and-profile";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-class-attendance.mdoc": {
	id: "en/educonnect-teacher-class-attendance.mdoc";
  slug: "en/educonnect-teacher-class-attendance";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-getting-started.mdoc": {
	id: "en/educonnect-teacher-getting-started.mdoc";
  slug: "en/educonnect-teacher-getting-started";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-my-attendance.mdoc": {
	id: "en/educonnect-teacher-my-attendance.mdoc";
  slug: "en/educonnect-teacher-my-attendance";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-my-profile.mdoc": {
	id: "en/educonnect-teacher-my-profile.mdoc";
  slug: "en/educonnect-teacher-my-profile";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-my-timetable.mdoc": {
	id: "en/educonnect-teacher-my-timetable.mdoc";
  slug: "en/educonnect-teacher-my-timetable";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-progress-reports.mdoc": {
	id: "en/educonnect-teacher-progress-reports.mdoc";
  slug: "en/educonnect-teacher-progress-reports";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-students-and-analytics.mdoc": {
	id: "en/educonnect-teacher-students-and-analytics.mdoc";
  slug: "en/educonnect-teacher-students-and-analytics";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-substitution.mdoc": {
	id: "en/educonnect-teacher-substitution.mdoc";
  slug: "en/educonnect-teacher-substitution";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-teacher-taking-attendance.mdoc": {
	id: "en/educonnect-teacher-taking-attendance.mdoc";
  slug: "en/educonnect-teacher-taking-attendance";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-add-a-class.mdoc": {
	id: "en/educonnect-tutorial-add-a-class.mdoc";
  slug: "en/educonnect-tutorial-add-a-class";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-add-a-student.mdoc": {
	id: "en/educonnect-tutorial-add-a-student.mdoc";
  slug: "en/educonnect-tutorial-add-a-student";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-add-a-teacher.mdoc": {
	id: "en/educonnect-tutorial-add-a-teacher.mdoc";
  slug: "en/educonnect-tutorial-add-a-teacher";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-bell-schedule.mdoc": {
	id: "en/educonnect-tutorial-bell-schedule.mdoc";
  slug: "en/educonnect-tutorial-bell-schedule";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-class-subjects.mdoc": {
	id: "en/educonnect-tutorial-class-subjects.mdoc";
  slug: "en/educonnect-tutorial-class-subjects";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-create-an-exam.mdoc": {
	id: "en/educonnect-tutorial-create-an-exam.mdoc";
  slug: "en/educonnect-tutorial-create-an-exam";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-day-close.mdoc": {
	id: "en/educonnect-tutorial-day-close.mdoc";
  slug: "en/educonnect-tutorial-day-close";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-discounts.mdoc": {
	id: "en/educonnect-tutorial-discounts.mdoc";
  slug: "en/educonnect-tutorial-discounts";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-enter-exam-results.mdoc": {
	id: "en/educonnect-tutorial-enter-exam-results.mdoc";
  slug: "en/educonnect-tutorial-enter-exam-results";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-fee-setup.mdoc": {
	id: "en/educonnect-tutorial-fee-setup.mdoc";
  slug: "en/educonnect-tutorial-fee-setup";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-generate-timetable.mdoc": {
	id: "en/educonnect-tutorial-generate-timetable.mdoc";
  slug: "en/educonnect-tutorial-generate-timetable";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-grade-curriculum.mdoc": {
	id: "en/educonnect-tutorial-grade-curriculum.mdoc";
  slug: "en/educonnect-tutorial-grade-curriculum";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-handbook.mdoc": {
	id: "en/educonnect-tutorial-handbook.mdoc";
  slug: "en/educonnect-tutorial-handbook";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-holidays-and-terms.mdoc": {
	id: "en/educonnect-tutorial-holidays-and-terms.mdoc";
  slug: "en/educonnect-tutorial-holidays-and-terms";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-id-cards.mdoc": {
	id: "en/educonnect-tutorial-id-cards.mdoc";
  slug: "en/educonnect-tutorial-id-cards";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-import-students.mdoc": {
	id: "en/educonnect-tutorial-import-students.mdoc";
  slug: "en/educonnect-tutorial-import-students";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-live-attendance.mdoc": {
	id: "en/educonnect-tutorial-live-attendance.mdoc";
  slug: "en/educonnect-tutorial-live-attendance";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-progress-reports.mdoc": {
	id: "en/educonnect-tutorial-progress-reports.mdoc";
  slug: "en/educonnect-tutorial-progress-reports";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-reconciliation.mdoc": {
	id: "en/educonnect-tutorial-reconciliation.mdoc";
  slug: "en/educonnect-tutorial-reconciliation";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-record-a-payment.mdoc": {
	id: "en/educonnect-tutorial-record-a-payment.mdoc";
  slug: "en/educonnect-tutorial-record-a-payment";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-send-messages.mdoc": {
	id: "en/educonnect-tutorial-send-messages.mdoc";
  slug: "en/educonnect-tutorial-send-messages";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-upload-exam-results.mdoc": {
	id: "en/educonnect-tutorial-upload-exam-results.mdoc";
  slug: "en/educonnect-tutorial-upload-exam-results";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/educonnect-tutorial-users-and-access.mdoc": {
	id: "en/educonnect-tutorial-users-and-access.mdoc";
  slug: "en/educonnect-tutorial-users-and-access";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/kindercare-overview.mdoc": {
	id: "en/kindercare-overview.mdoc";
  slug: "en/kindercare-overview";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/kindercare-parent-app.mdoc": {
	id: "en/kindercare-parent-app.mdoc";
  slug: "en/kindercare-parent-app";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/kindercare-staff-activities.mdoc": {
	id: "en/kindercare-staff-activities.mdoc";
  slug: "en/kindercare-staff-activities";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/kindercare-staff-announcements.mdoc": {
	id: "en/kindercare-staff-announcements.mdoc";
  slug: "en/kindercare-staff-announcements";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/kindercare-staff-getting-started.mdoc": {
	id: "en/kindercare-staff-getting-started.mdoc";
  slug: "en/kindercare-staff-getting-started";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/kindercare-staff-reports.mdoc": {
	id: "en/kindercare-staff-reports.mdoc";
  slug: "en/kindercare-staff-reports";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-head-office-group-reporting.mdoc": {
	id: "en/shared-head-office-group-reporting.mdoc";
  slug: "en/shared-head-office-group-reporting";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-institute-branding.mdoc": {
	id: "en/shared-institute-branding.mdoc";
  slug: "en/shared-institute-branding";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-logging-in.mdoc": {
	id: "en/shared-logging-in.mdoc";
  slug: "en/shared-logging-in";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-parent-getting-started.mdoc": {
	id: "en/shared-parent-getting-started.mdoc";
  slug: "en/shared-parent-getting-started";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-parent-payments.mdoc": {
	id: "en/shared-parent-payments.mdoc";
  slug: "en/shared-parent-payments";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-parent-progress-reports.mdoc": {
	id: "en/shared-parent-progress-reports.mdoc";
  slug: "en/shared-parent-progress-reports";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-parent-registration.mdoc": {
	id: "en/shared-parent-registration.mdoc";
  slug: "en/shared-parent-registration";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-parent-student-analytics.mdoc": {
	id: "en/shared-parent-student-analytics.mdoc";
  slug: "en/shared-parent-student-analytics";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-accounting-overview.mdoc": {
	id: "en/shared-staff-accounting-overview.mdoc";
  slug: "en/shared-staff-accounting-overview";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-analytics.mdoc": {
	id: "en/shared-staff-analytics.mdoc";
  slug: "en/shared-staff-analytics";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-attendance-overview.mdoc": {
	id: "en/shared-staff-attendance-overview.mdoc";
  slug: "en/shared-staff-attendance-overview";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-exam-results.mdoc": {
	id: "en/shared-staff-exam-results.mdoc";
  slug: "en/shared-staff-exam-results";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-student-admissions-management.mdoc": {
	id: "en/shared-staff-student-admissions-management.mdoc";
  slug: "en/shared-staff-student-admissions-management";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-teacher-attendance.mdoc": {
	id: "en/shared-staff-teacher-attendance.mdoc";
  slug: "en/shared-staff-teacher-attendance";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-teacher-management.mdoc": {
	id: "en/shared-staff-teacher-management.mdoc";
  slug: "en/shared-staff-teacher-management";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
"en/shared-staff-timetable.mdoc": {
	id: "en/shared-staff-timetable.mdoc";
  slug: "en/shared-staff-timetable";
  body: string;
  collection: "docs";
  data: InferEntrySchema<"docs">
} & { render(): Render[".mdoc"] };
};
"pages": {
"en/about.mdoc": {
	id: "en/about.mdoc";
  slug: "en/about";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/cancellation-policy.mdoc": {
	id: "en/cancellation-policy.mdoc";
  slug: "en/cancellation-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/contact.mdoc": {
	id: "en/contact.mdoc";
  slug: "en/contact";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/cookies-and-third-parties.mdoc": {
	id: "en/cookies-and-third-parties.mdoc";
  slug: "en/cookies-and-third-parties";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/educonnect-privacy-policy.mdoc": {
	id: "en/educonnect-privacy-policy.mdoc";
  slug: "en/educonnect-privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/homepage.mdoc": {
	id: "en/homepage.mdoc";
  slug: "en/homepage";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/kinder-care-privacy-policy.mdoc": {
	id: "en/kinder-care-privacy-policy.mdoc";
  slug: "en/kinder-care-privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/legal.mdoc": {
	id: "en/legal.mdoc";
  slug: "en/legal";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/news.mdoc": {
	id: "en/news.mdoc";
  slug: "en/news";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/payment-disclaimer.mdoc": {
	id: "en/payment-disclaimer.mdoc";
  slug: "en/payment-disclaimer";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/platform-privacy.mdoc": {
	id: "en/platform-privacy.mdoc";
  slug: "en/platform-privacy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/privacy-policy.mdoc": {
	id: "en/privacy-policy.mdoc";
  slug: "en/privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/refund-policy.mdoc": {
	id: "en/refund-policy.mdoc";
  slug: "en/refund-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/terms-and-conditions.mdoc": {
	id: "en/terms-and-conditions.mdoc";
  slug: "en/terms-and-conditions";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/website-privacy.mdoc": {
	id: "en/website-privacy.mdoc";
  slug: "en/website-privacy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"en/works.mdoc": {
	id: "en/works.mdoc";
  slug: "en/works";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/about.mdoc": {
	id: "es/about.mdoc";
  slug: "es/about";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/cancellation-policy.mdoc": {
	id: "es/cancellation-policy.mdoc";
  slug: "es/cancellation-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/contact.mdoc": {
	id: "es/contact.mdoc";
  slug: "es/contact";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/cookies-and-third-parties.mdoc": {
	id: "es/cookies-and-third-parties.mdoc";
  slug: "es/cookies-and-third-parties";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/educonnect-privacy-policy.mdoc": {
	id: "es/educonnect-privacy-policy.mdoc";
  slug: "es/educonnect-privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/homepage.mdoc": {
	id: "es/homepage.mdoc";
  slug: "es/homepage";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/kinder-care-privacy-policy.mdoc": {
	id: "es/kinder-care-privacy-policy.mdoc";
  slug: "es/kinder-care-privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/legal.mdoc": {
	id: "es/legal.mdoc";
  slug: "es/legal";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/news.mdoc": {
	id: "es/news.mdoc";
  slug: "es/news";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/payment-disclaimer.mdoc": {
	id: "es/payment-disclaimer.mdoc";
  slug: "es/payment-disclaimer";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/platform-privacy.mdoc": {
	id: "es/platform-privacy.mdoc";
  slug: "es/platform-privacy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/privacy-policy.mdoc": {
	id: "es/privacy-policy.mdoc";
  slug: "es/privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/refund-policy.mdoc": {
	id: "es/refund-policy.mdoc";
  slug: "es/refund-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/terms-and-conditions.mdoc": {
	id: "es/terms-and-conditions.mdoc";
  slug: "es/terms-and-conditions";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/website-privacy.mdoc": {
	id: "es/website-privacy.mdoc";
  slug: "es/website-privacy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"es/works.mdoc": {
	id: "es/works.mdoc";
  slug: "es/works";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/about.mdoc": {
	id: "ms/about.mdoc";
  slug: "ms/about";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/cancellation-policy.mdoc": {
	id: "ms/cancellation-policy.mdoc";
  slug: "ms/cancellation-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/contact.mdoc": {
	id: "ms/contact.mdoc";
  slug: "ms/contact";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/cookies-and-third-parties.mdoc": {
	id: "ms/cookies-and-third-parties.mdoc";
  slug: "ms/cookies-and-third-parties";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/educonnect-privacy-policy.mdoc": {
	id: "ms/educonnect-privacy-policy.mdoc";
  slug: "ms/educonnect-privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/homepage.mdoc": {
	id: "ms/homepage.mdoc";
  slug: "ms/homepage";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/kinder-care-privacy-policy.mdoc": {
	id: "ms/kinder-care-privacy-policy.mdoc";
  slug: "ms/kinder-care-privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/legal.mdoc": {
	id: "ms/legal.mdoc";
  slug: "ms/legal";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/news.mdoc": {
	id: "ms/news.mdoc";
  slug: "ms/news";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/payment-disclaimer.mdoc": {
	id: "ms/payment-disclaimer.mdoc";
  slug: "ms/payment-disclaimer";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/platform-privacy.mdoc": {
	id: "ms/platform-privacy.mdoc";
  slug: "ms/platform-privacy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/privacy-policy.mdoc": {
	id: "ms/privacy-policy.mdoc";
  slug: "ms/privacy-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/refund-policy.mdoc": {
	id: "ms/refund-policy.mdoc";
  slug: "ms/refund-policy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/terms-and-conditions.mdoc": {
	id: "ms/terms-and-conditions.mdoc";
  slug: "ms/terms-and-conditions";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/website-privacy.mdoc": {
	id: "ms/website-privacy.mdoc";
  slug: "ms/website-privacy";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
"ms/works.mdoc": {
	id: "ms/works.mdoc";
  slug: "ms/works";
  body: string;
  collection: "pages";
  data: InferEntrySchema<"pages">
} & { render(): Render[".mdoc"] };
};
"posts": {
"en/future-of-edutech.mdoc": {
	id: "en/future-of-edutech.mdoc";
  slug: "en/future-of-edutech";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"en/the-case-for-boring-industrial-software.mdoc": {
	id: "en/the-case-for-boring-industrial-software.mdoc";
  slug: "en/the-case-for-boring-industrial-software";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"en/what-a-restaurant-needs-from-an-erp.mdoc": {
	id: "en/what-a-restaurant-needs-from-an-erp.mdoc";
  slug: "en/what-a-restaurant-needs-from-an-erp";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"es/future-of-edutech.mdoc": {
	id: "es/future-of-edutech.mdoc";
  slug: "es/future-of-edutech";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"es/the-case-for-boring-industrial-software.mdoc": {
	id: "es/the-case-for-boring-industrial-software.mdoc";
  slug: "es/the-case-for-boring-industrial-software";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"es/what-a-restaurant-needs-from-an-erp.mdoc": {
	id: "es/what-a-restaurant-needs-from-an-erp.mdoc";
  slug: "es/what-a-restaurant-needs-from-an-erp";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"ms/future-of-edutech.mdoc": {
	id: "ms/future-of-edutech.mdoc";
  slug: "ms/future-of-edutech";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"ms/the-case-for-boring-industrial-software.mdoc": {
	id: "ms/the-case-for-boring-industrial-software.mdoc";
  slug: "ms/the-case-for-boring-industrial-software";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
"ms/what-a-restaurant-needs-from-an-erp.mdoc": {
	id: "ms/what-a-restaurant-needs-from-an-erp.mdoc";
  slug: "ms/what-a-restaurant-needs-from-an-erp";
  body: string;
  collection: "posts";
  data: InferEntrySchema<"posts">
} & { render(): Render[".mdoc"] };
};
"services": {
};
"works": {
"en/duesautomata.mdoc": {
	id: "en/duesautomata.mdoc";
  slug: "en/duesautomata";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"en/educonnect.mdoc": {
	id: "en/educonnect.mdoc";
  slug: "en/educonnect";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"en/simmeringerp.mdoc": {
	id: "en/simmeringerp.mdoc";
  slug: "en/simmeringerp";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"es/duesautomata.mdoc": {
	id: "es/duesautomata.mdoc";
  slug: "es/duesautomata";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"es/educonnect.mdoc": {
	id: "es/educonnect.mdoc";
  slug: "es/educonnect";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"es/simmeringerp.mdoc": {
	id: "es/simmeringerp.mdoc";
  slug: "es/simmeringerp";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"ms/duesautomata.mdoc": {
	id: "ms/duesautomata.mdoc";
  slug: "ms/duesautomata";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"ms/educonnect.mdoc": {
	id: "ms/educonnect.mdoc";
  slug: "ms/educonnect";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
"ms/simmeringerp.mdoc": {
	id: "ms/simmeringerp.mdoc";
  slug: "ms/simmeringerp";
  body: string;
  collection: "works";
  data: InferEntrySchema<"works">
} & { render(): Render[".mdoc"] };
};

	};

	type DataEntryMap = {
		"global": {
"contacts": {
	id: "contacts";
  collection: "global";
  data: any
};
"en/footer": {
	id: "en/footer";
  collection: "global";
  data: any
};
"en/header": {
	id: "en/header";
  collection: "global";
  data: any
};
"en/seo": {
	id: "en/seo";
  collection: "global";
  data: any
};
"es/footer": {
	id: "es/footer";
  collection: "global";
  data: any
};
"es/header": {
	id: "es/header";
  collection: "global";
  data: any
};
"es/seo": {
	id: "es/seo";
  collection: "global";
  data: any
};
"ms/footer": {
	id: "ms/footer";
  collection: "global";
  data: any
};
"ms/header": {
	id: "ms/header";
  collection: "global";
  data: any
};
"ms/seo": {
	id: "ms/seo";
  collection: "global";
  data: any
};
"style": {
	id: "style";
  collection: "global";
  data: any
};
"widget": {
	id: "widget";
  collection: "global";
  data: any
};
};

	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../src/content/config.js");
}
