// biome-ignore lint: AssemblyScript not support import type
import{ LikeDistributed as LikeDistributedEvent } from "../generated/Like/Like";
import { Like } from "../generated/schema";

export function handleLikeDistributed(event: LikeDistributedEvent): void {
	// Create unique ID combining from-bookId-reviewId-txHash for uniqueness
	const id = event.params.from
		.toHexString()
		.concat("-")
		.concat(event.params.bookId.toString())
		.concat("-")
		.concat(event.params.reviewId.toString())
		.concat("-")
		.concat(event.transaction.hash.toHexString());

	const entity = new Like(id);

	entity.from = event.params.from;
	entity.book = event.params.bookId.toString(); // Reference to Book entity
	entity.review = event.params.reviewId.toString(); // Reference to Review entity
	entity.bookId = event.params.bookId;
	entity.reviewId = event.params.reviewId;
	entity.amount = event.params.amount;

	entity.blockNumber = event.block.number;
	entity.blockTimestamp = event.block.timestamp;
	entity.transactionHash = event.transaction.hash;

	entity.save();
}
