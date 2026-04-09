import Types "types/contact";
import ContactMixin "mixins/contact-api";
import List "mo:core/List";

actor {
  let submissions = List.empty<Types.ContactSubmission>();
  let nextId = { var val : Nat = 0 };

  include ContactMixin(submissions, nextId);
};
