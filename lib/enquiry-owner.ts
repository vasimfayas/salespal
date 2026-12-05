/** Operations raise enquiries on the client's behalf: the client's salesman owns them (their list, follow-up, target). */
export const enquiryOwnerId = (actor: { role_id: number; id: number }, clientSalesmanId: number) =>
  actor.role_id === 5 ? clientSalesmanId : actor.id;
