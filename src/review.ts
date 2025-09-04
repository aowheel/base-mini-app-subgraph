// biome-ignore lint: AssemblyScript not support import type
import { ReviewMinted as ReviewMintedEvent } from "../generated/Review/Review";
import { Review } from "../generated/schema";

export function handleReviewMinted(event: ReviewMintedEvent): void {
	const entity = new Review(event.params.reviewId.toString());

	entity.reviewId = event.params.reviewId;
	entity.book = event.params.bookId.toString(); // Reference to Book entity
	entity.bookId = event.params.bookId;
	entity.owner = event.params.to;
	entity.reviewURI = event.params.reviewURI;

	entity.blockNumber = event.block.number;
	entity.blockTimestamp = event.block.timestamp;
	entity.transactionHash = event.transaction.hash;

	entity.save();
}
