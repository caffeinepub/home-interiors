import Types "../types/contact";
import ContactLib "../lib/contact";
import List "mo:core/List";

mixin (submissions : List.List<Types.ContactSubmission>, nextId : { var val : Nat }) {
  public func submitContact(name : Text, email : Text, mobile : Text, workDetails : Text) : async Bool {
    ContactLib.submit(submissions, nextId, name, email, mobile, workDetails);
  };

  public query func getContacts() : async [Types.ContactSubmission] {
    ContactLib.getAll(submissions);
  };
};
