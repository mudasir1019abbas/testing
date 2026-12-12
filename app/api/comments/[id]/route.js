import { connectDB } from "@/lib/db";
import { fail, json, serverError } from "@/lib/http";
import { getCurrentUser } from "@/lib/currentUser";
import { deleteComment, getComment } from "@/models/Engagement";

// DELETE: the author or an admin can remove a comment.
export async function DELETE(request, { params }) {
  const { id } = await params;
  const commentId = Number(id);
  if (!Number.isInteger(commentId) || commentId < 1) return fail("Invalid comment.", 400);

  try {
    await connectDB();
    const user = await getCurrentUser();
    if (!user) return fail("Please log in.", 401);

    const comment = await getComment(commentId);
    if (!comment) return fail("Comment not found.", 404);
    if (!user.isAdmin && comment.userId !== user.id) return fail("You cannot delete this comment.", 403);

    await deleteComment(commentId);
    return json({ message: "Comment deleted." });
  } catch (err) {
    return serverError(err, "comment delete");
  }
}
