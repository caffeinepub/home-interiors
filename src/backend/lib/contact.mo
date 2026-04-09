import Types "../types/contact";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type ContactSubmission = Types.ContactSubmission;

  public func submit(
    submissions : List.List<ContactSubmission>,
    nextId : { var val : Nat },
    name : Text,
    email : Text,
    mobile : Text,
    workDetails : Text,
  ) : Bool {
    let submission : ContactSubmission = {
      id = nextId.val;
      name;
      email;
      mobile;
      workDetails;
      timestamp = Time.now();
    };
    submissions.add(submission);
    nextId.val += 1;
    true;
  };

  public func getAll(submissions : List.List<ContactSubmission>) : [ContactSubmission] {
    submissions.toArray();
  };
};
