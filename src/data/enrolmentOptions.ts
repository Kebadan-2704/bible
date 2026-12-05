export interface ProgrammeOption {
  value: string;
  label: string;
  paramKey: string;
  aliases?: string[];
}

export interface ProgrammeGroup {
  label: string;
  options: ProgrammeOption[];
}

export const PROGRAMME_GROUPS: ProgrammeGroup[] = [
  {
    label: "Undergraduate Theology & Ministry",
    options: [
      {
        value: "B.Th. — Bachelor of Theology",
        label: "B.Th. — Bachelor of Theology",
        paramKey: "b-th",
        aliases: ["bth", "b.th", "b.th.", "bachelor-of-theology"],
      },
      {
        value: "B.D. / B.Div. — Bachelor of Divinity",
        label: "B.D. / B.Div. — Bachelor of Divinity",
        paramKey: "b-div",
        aliases: ["bd", "b.d", "b.d.", "bdiv", "b.div", "b.div.", "bachelor-of-divinity"],
      },
      {
        value: "B.Min. — Bachelor of Ministry",
        label: "B.Min. — Bachelor of Ministry",
        paramKey: "b-min",
        aliases: ["bmin", "b.min", "b.min.", "bachelor-of-ministry"],
      },
    ],
  },
  {
    label: "Postgraduate & Master's Programmes",
    options: [
      {
        value: "M.Div. — Master of Divinity",
        label: "M.Div. — Master of Divinity",
        paramKey: "m-div",
        aliases: ["mdiv", "m.div", "m.div.", "master-of-divinity", "masters"],
      },
      {
        value: "M.Th. — Master of Theology",
        label: "M.Th. — Master of Theology",
        paramKey: "m-th",
        aliases: ["mth", "m.th", "m.th.", "master-of-theology"],
      },
      {
        value: "M.Min. — Master of Ministry",
        label: "M.Min. — Master of Ministry",
        paramKey: "m-min",
        aliases: ["mmin", "m.min", "m.min.", "master-of-ministry"],
      },
    ],
  },
  {
    label: "Doctoral & Research Programmes",
    options: [
      {
        value: "Ph.D. in Theology (4 Years)",
        label: "Ph.D. in Theology (Doctoral Research — 4 Years)",
        paramKey: "ph-d",
        aliases: ["phd", "ph.d", "ph.d.", "phd-theology", "doctoral"],
      },
      {
        value: "D.Min. — Doctor of Ministry",
        label: "D.Min. — Doctor of Ministry",
        paramKey: "d-min",
        aliases: ["dmin", "d.min", "d.min.", "doctor-of-ministry"],
      },
      {
        value: "Th.D. — Doctor of Theology",
        label: "Th.D. — Doctor of Theology",
        paramKey: "th-d",
        aliases: ["thd", "th.d", "th.d.", "doctor-of-theology"],
      },
      {
        value: "D.D. — Doctor of Divinity",
        label: "D.D. — Doctor of Divinity",
        paramKey: "d-d",
        aliases: ["dd", "d.d", "d.d.", "doctor-of-divinity"],
      },
      {
        value: "Honorary Doctorate (Honoris Causa)",
        label: "Honorary Doctorate (Honoris Causa)",
        paramKey: "honoris-causa",
        aliases: ["honorary", "honorary-doctorate", "honoris"],
      },
    ],
  },
  {
    label: "Clerical Ordinance Courses",
    options: [
      {
        value: "Ordinance Track — Evangelist",
        label: "Ordinance Course — Evangelist",
        paramKey: "evangelist",
        aliases: ["ordinance", "ordinance-evangelist"],
      },
      {
        value: "Ordinance Track — Pastor",
        label: "Ordinance Course — Pastor",
        paramKey: "pastor",
        aliases: ["ordinance-pastor"],
      },
      {
        value: "Ordinance Track — Apostle",
        label: "Ordinance Course — Apostle",
        paramKey: "apostle",
        aliases: ["ordinance-apostle"],
      },
      {
        value: "Ordinance Track — Reverend",
        label: "Ordinance Course — Reverend",
        paramKey: "reverend",
        aliases: ["ordinance-reverend"],
      },
      {
        value: "Ordinance Track — Bishop",
        label: "Ordinance Course — Bishop",
        paramKey: "bishop",
        aliases: ["ordinance-bishop"],
      },
    ],
  },
  {
    label: "Specialisation Tracks & Languages",
    options: [
      {
        value: "Biblical Languages (Hebrew, Aramaic, Greek)",
        label: "Biblical Languages (Hebrew, Aramaic & Koine Greek)",
        paramKey: "ancient-languages",
        aliases: ["languages", "biblical-languages"],
      },
      {
        value: "Specialisation — Systematic Theology (S.T.)",
        label: "Specialisation — Systematic Theology (S.T.)",
        paramKey: "systematic-theology",
      },
      {
        value: "Specialisation — New Testament Electives (N.T.)",
        label: "Specialisation — New Testament Electives (N.T.)",
        paramKey: "new-testament",
      },
      {
        value: "Specialisation — Christian Ethics (C.E.)",
        label: "Specialisation — Christian Ethics (C.E.)",
        paramKey: "christian-ethics",
      },
      {
        value: "Specialisation — Elective Courses & Seminars",
        label: "Specialisation — Elective Courses & Seminars",
        paramKey: "elective-courses",
      },
      {
        value: "Specialisation — Institutes of the Christian Religion",
        label: "Specialisation — Institutes of the Christian Religion",
        paramKey: "theological-institutes",
      },
    ],
  },
];

const PROGRAMME_PARAM_MAP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const group of PROGRAMME_GROUPS) {
    for (const option of group.options) {
      map[option.paramKey.toLowerCase()] = option.value;
      map[option.value.toLowerCase()] = option.value;
      for (const alias of option.aliases ?? []) {
        map[alias.toLowerCase()] = option.value;
      }
    }
  }
  return map;
})();

export function resolveProgrammeParam(rawParam?: string | null): string {
  if (!rawParam) return "";
  const normalized = rawParam.trim().toLowerCase();
  if (!normalized) return "";
  return PROGRAMME_PARAM_MAP[normalized] ?? "";
}

export function buildDegreeEnquiryHref(degreeCodeOrSlug: string): string {
  const normalized = degreeCodeOrSlug.trim().toLowerCase();
  return `/contact?type=admissions&programme=${encodeURIComponent(normalized)}`;
}
